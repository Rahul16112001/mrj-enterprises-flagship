"use client";

import React, { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  label: string;
  tier: number;
  color: string;
}

interface DataPacket {
  fromNode: number;
  toNode: number;
  progress: number;
  speed: number;
  color: string;
}

export const HeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Check reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
      initNodes();
    };

    window.addEventListener("resize", handleResize);

    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      radius: 180,
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Node definitions representing distributed architecture tiers
    const nodeLabels = [
      { label: "USER TIER", tier: 1, color: "#00F0FF" },
      { label: "EDGE GATEWAY", tier: 2, color: "#3B82F6" },
      { label: "CORE API", tier: 3, color: "#8B5CF6" },
      { label: "STATE MACHINE", tier: 4, color: "#3B82F6" },
      { label: "AI INFERENCE", tier: 5, color: "#00F0FF" },
      { label: "REDIS PUB/SUB", tier: 6, color: "#10B981" },
      { label: "POSTGRES DB", tier: 7, color: "#8B5CF6" },
      { label: "MULTI-CDN", tier: 8, color: "#00F0FF" },
    ];

    let nodes: Node[] = [];
    let connections: [number, number][] = [];
    let packets: DataPacket[] = [];

    const initNodes = () => {
      nodes = [];
      connections = [];
      packets = [];

      const totalNodes = nodeLabels.length;
      nodeLabels.forEach((item, index) => {
        // Layout nodes in a balanced topological network across the canvas
        const col = index % 4;
        const row = Math.floor(index / 4);

        const baseX = (width * 0.18) + col * (width * 0.22);
        const baseY = (height * 0.25) + row * (height * 0.35) + (col % 2 === 1 ? 40 : -20);

        nodes.push({
          x: baseX + (Math.random() - 0.5) * 40,
          y: baseY + (Math.random() - 0.5) * 30,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: index === 0 || index === totalNodes - 1 ? 4.5 : 3.5,
          label: item.label,
          tier: item.tier,
          color: item.color,
        });
      });

      // Establish architectural connections
      connections = [
        [0, 1], // User -> Edge
        [1, 2], // Edge -> API
        [2, 3], // API -> State Machine
        [2, 4], // API -> AI Inference
        [3, 5], // State Machine -> Redis
        [3, 6], // State Machine -> Postgres
        [4, 6], // AI -> Postgres
        [1, 7], // Edge -> Multi-CDN
        [5, 1], // Redis -> Edge (WebSocket notify)
      ];

      // Spawn flowing data packets along connections
      connections.forEach(([from, to]) => {
        packets.push({
          fromNode: from,
          toNode: to,
          progress: Math.random(),
          speed: 0.004 + Math.random() * 0.006,
          color: nodes[from].color,
        });
      });
    };

    initNodes();

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Draw subtle background grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw radial mouse glow
      const gradient = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        0,
        mouse.x,
        mouse.y,
        mouse.radius * 1.5
      );
      gradient.addColorStop(0, "rgba(0, 240, 255, 0.06)");
      gradient.addColorStop(0.5, "rgba(139, 92, 246, 0.03)");
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Update and draw connections
      connections.forEach(([i, j]) => {
        const n1 = nodes[i];
        const n2 = nodes[j];
        if (!n1 || !n2) return;

        const distMouse = Math.hypot(
          (n1.x + n2.x) / 2 - mouse.x,
          (n1.y + n2.y) / 2 - mouse.y
        );
        const isNearMouse = distMouse < mouse.radius;

        ctx.beginPath();
        ctx.moveTo(n1.x, n1.y);
        ctx.lineTo(n2.x, n2.y);
        ctx.strokeStyle = isNearMouse
          ? "rgba(0, 240, 255, 0.35)"
          : "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = isNearMouse ? 1.5 : 1;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Update and draw data packets
      if (!prefersReducedMotion) {
        packets.forEach((pkt) => {
          const from = nodes[pkt.fromNode];
          const to = nodes[pkt.toNode];
          if (!from || !to) return;

          pkt.progress += pkt.speed;
          if (pkt.progress > 1) pkt.progress = 0;

          const px = from.x + (to.x - from.x) * pkt.progress;
          const py = from.y + (to.y - from.y) * pkt.progress;

          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = pkt.color;
          ctx.shadowColor = pkt.color;
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;
        });
      }

      // Update and draw nodes
      nodes.forEach((node) => {
        if (!prefersReducedMotion) {
          node.x += node.vx;
          node.y += node.vy;

          // Gentle boundary bounce
          if (node.x < 50 || node.x > width - 50) node.vx *= -1;
          if (node.y < 50 || node.y > height - 50) node.vy *= -1;

          // Mouse influence
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius && dist > 0) {
            const force = (mouse.radius - dist) / mouse.radius;
            node.x -= (dx / dist) * force * 1.2;
            node.y -= (dy / dist) * force * 1.2;
          }
        }

        // Draw node pulse ring
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 2.2, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Draw node core
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Draw node technical label
        ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
        ctx.font = "9px monospace";
        ctx.textAlign = "center";
        ctx.fillText(node.label, node.x, node.y + node.radius + 14);
      });

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
    />
  );
};
