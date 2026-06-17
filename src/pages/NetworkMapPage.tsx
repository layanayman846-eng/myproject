import { useState, useEffect, useRef, useCallback } from 'react';
import { Network, X, Router, Server, Laptop, Monitor } from 'lucide-react';
import { mockDevices } from '@/data/mockData';
import type { Device } from '@/types';

interface NetworkNode {
  id: string;
  label: string;
  x: number;
  y: number;
  device: Device;
  connections: string[];
}

export default function NetworkMapPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [nodes, setNodes] = useState<NetworkNode[]>([]);
  const [selectedNode, setSelectedNode] = useState<Device | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });

  // Initialize nodes from devices
  useEffect(() => {
    const centerX = 400;
    const centerY = 300;
    const radius = 200;

    const newNodes: NetworkNode[] = mockDevices.map((device, index) => {
      const angle = (index / mockDevices.length) * 2 * Math.PI - Math.PI / 2;
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);

      // Create connections (routers connect to all, others connect to nearest router)
      const connections: string[] = [];
      if (device.type === 'Router') {
        // Routers connect to switches and servers
        mockDevices.forEach((d) => {
          if (d.type === 'Switch' || d.type === 'Server') {
            connections.push(d.id);
          }
        });
      } else if (device.type === 'Switch') {
        // Switches connect to routers and PCs
        mockDevices.forEach((d) => {
          if (d.type === 'Router' || d.type === 'PC') {
            connections.push(d.id);
          }
        });
      } else {
        // PCs and servers connect to switches
        mockDevices.forEach((d) => {
          if (d.type === 'Switch' || d.type === 'Router') {
            connections.push(d.id);
          }
        });
      }

      return {
        id: device.id,
        label: device.name,
        x,
        y,
        device,
        connections: connections.slice(0, 3), // Limit connections for clarity
      };
    });

    setNodes(newNodes);
  }, []);

  // Draw the network map
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || nodes.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Apply transforms
    ctx.save();
    ctx.translate(offset.x, offset.y);
    ctx.scale(scale, scale);

    // Draw connections
    nodes.forEach((node) => {
      node.connections.forEach((targetId) => {
        const target = nodes.find((n) => n.id === targetId);
        if (!target) return;

        const isHovered = hoveredNode === node.id || hoveredNode === targetId;

        ctx.beginPath();
        ctx.moveTo(node.x, node.y);
        ctx.lineTo(target.x, target.y);
        ctx.strokeStyle = isHovered
          ? 'rgba(6, 182, 212, 0.6)'
          : node.device.status === 'Online' && target.device.status === 'Online'
          ? 'rgba(6, 182, 212, 0.2)'
          : 'rgba(239, 68, 68, 0.2)';
        ctx.lineWidth = isHovered ? 2 : 1;
        ctx.stroke();

        // Animated dots on lines for online connections
        if (node.device.status === 'Online' && target.device.status === 'Online') {
          const time = Date.now() / 1000;
          const dotPos = (time % 1);
          const dotX = node.x + (target.x - node.x) * dotPos;
          const dotY = node.y + (target.y - node.y) * dotPos;
          ctx.beginPath();
          ctx.arc(dotX, dotY, 2, 0, 2 * Math.PI);
          ctx.fillStyle = 'rgba(6, 182, 212, 0.8)';
          ctx.fill();
        }
      });
    });

    // Draw nodes
    nodes.forEach((node) => {
      const isHovered = hoveredNode === node.id;
      const isSelected = selectedNode?.id === node.id;
      const radius = isHovered || isSelected ? 35 : 30;

      // Glow effect for hovered/selected
      if (isHovered || isSelected) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius + 10, 0, 2 * Math.PI);
        ctx.fillStyle =
          node.device.status === 'Online'
            ? 'rgba(6, 182, 212, 0.2)'
            : 'rgba(239, 68, 68, 0.2)';
        ctx.fill();
      }

      // Node circle
      ctx.beginPath();
      ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = '#1f2937';
      ctx.fill();
      ctx.strokeStyle =
        node.device.status === 'Online'
          ? isHovered || isSelected
            ? '#22d3ee'
            : '#10b981'
          : '#ef4444';
      ctx.lineWidth = isHovered || isSelected ? 3 : 2;
      ctx.stroke();

      // Status indicator
      ctx.beginPath();
      ctx.arc(node.x + radius - 5, node.y - radius + 5, 6, 0, 2 * Math.PI);
      ctx.fillStyle = node.device.status === 'Online' ? '#10b981' : '#ef4444';
      ctx.fill();

      // Label
      ctx.fillStyle = '#e5e7eb';
      ctx.font = `${isHovered || isSelected ? 'bold' : 'normal'} 12px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(node.label, node.x, node.y + radius + 18);

      // Type label
      ctx.fillStyle = '#9ca3af';
      ctx.font = '10px sans-serif';
      ctx.fillText(node.device.type, node.x, node.y + radius + 30);
    });

    ctx.restore();
  }, [nodes, hoveredNode, selectedNode, scale, offset]);

  // Animation loop
  useEffect(() => {
    let animationId: number;

    const animate = () => {
      draw();
      animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationId);
  }, [draw]);

  // Handle mouse events
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left - offset.x) / scale;
    const y = (e.clientY - rect.top - offset.y) / scale;

    // Check for hovered node
    const hovered = nodes.find((node) => {
      const dx = node.x - x;
      const dy = node.y - y;
      return Math.sqrt(dx * dx + dy * dy) < 35;
    });

    setHoveredNode(hovered?.id || null);

    if (isDragging.current) {
      setOffset({
        x: e.clientX - dragStart.current.x,
        y: e.clientY - dragStart.current.y,
      });
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left - offset.x) / scale;
    const y = (e.clientY - rect.top - offset.y) / scale;

    const clicked = nodes.find((node) => {
      const dx = node.x - x;
      const dy = node.y - y;
      return Math.sqrt(dx * dx + dy * dy) < 35;
    });

    setSelectedNode(clicked?.device || null);
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setScale((prev) => Math.min(Math.max(prev * delta, 0.5), 3));
  };

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'Router':
        return <Router size={20} />;
      case 'Switch':
        return <Monitor size={20} />;
      case 'Server':
        return <Server size={20} />;
      case 'PC':
        return <Laptop size={20} />;
      default:
        return <Monitor size={20} />;
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Network className="text-cyan-400" size={24} />
          <h1 className="text-2xl font-bold">خريطة الشبكة</h1>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span>Online</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span>Offline</span>
          </div>
        </div>
      </div>

      {/* Canvas Container */}
      <div className="bg-[#111827] border border-white/5 rounded-xl overflow-hidden relative">
        <canvas
          ref={canvasRef}
          width={800}
          height={600}
          className="w-full cursor-move"
          onMouseMove={handleMouseMove}
          onClick={handleClick}
          onWheel={handleWheel}
          onMouseDown={(e) => {
            isDragging.current = true;
            dragStart.current = {
              x: e.clientX - offset.x,
              y: e.clientY - offset.y,
            };
          }}
          onMouseUp={() => {
            isDragging.current = false;
          }}
          onMouseLeave={() => {
            isDragging.current = false;
            setHoveredNode(null);
          }}
        />

        {/* Zoom Controls */}
        <div className="absolute bottom-4 left-4 flex flex-col gap-2">
          <button
            onClick={() => setScale((prev) => Math.min(prev * 1.2, 3))}
            className="w-8 h-8 bg-[#1f2937] border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            +
          </button>
          <button
            onClick={() => setScale(1)}
            className="w-8 h-8 bg-[#1f2937] border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors text-xs"
          >
            1x
          </button>
          <button
            onClick={() => setScale((prev) => Math.max(prev * 0.8, 0.5))}
            className="w-8 h-8 bg-[#1f2937] border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            -
          </button>
        </div>

        {/* Node Details Panel */}
        {selectedNode && (
          <div className="absolute top-4 right-4 w-72 bg-[#1f2937]/95 backdrop-blur-sm border border-white/10 rounded-xl p-4 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className={`p-2 rounded-lg ${
                  selectedNode.status === 'Online' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                }`}>
                  {getDeviceIcon(selectedNode.type)}
                </div>
                <div>
                  <h3 className="font-bold">{selectedNode.name}</h3>
                  <span className="text-xs text-gray-400">{selectedNode.type}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedNode(null)}
                className="p-1 hover:bg-white/10 rounded transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">IP Address</span>
                <span className="font-mono">{selectedNode.ip}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">MAC Address</span>
                <span className="font-mono text-xs">{selectedNode.macAddress}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">الحالة</span>
                <span className={selectedNode.status === 'Online' ? 'text-green-400' : 'text-red-400'}>
                  {selectedNode.status}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">آخر استجابة</span>
                <span>{selectedNode.lastResponse}</span>
              </div>
              {selectedNode.status === 'Online' && (
                <>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">CPU Usage</span>
                    <span>{selectedNode.cpuUsage}%</span>
                  </div>
                  <div className="h-1.5 bg-[#0a0f1c] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        selectedNode.cpuUsage > 80 ? 'bg-red-500' : selectedNode.cpuUsage > 60 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${selectedNode.cpuUsage}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">RAM Usage</span>
                    <span>{selectedNode.ramUsage}%</span>
                  </div>
                  <div className="h-1.5 bg-[#0a0f1c] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        selectedNode.ramUsage > 80 ? 'bg-red-500' : selectedNode.ramUsage > 60 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${selectedNode.ramUsage}%` }}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
