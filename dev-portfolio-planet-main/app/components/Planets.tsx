import React, { useEffect, useRef } from 'react';

// Enhanced Space Background with Shooting Stars and Realistic Planets
const EnhancedSpaceBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animationFrameId: number;
    // Regular twinkling stars
    class Star {
      x: number;
      y: number;
      size: number;
      speed: number;
      opacity: number;
      twinkleSpeed: number;

      constructor() {
    // Shooting stars
    class ShootingStar {
      x: number;
      y: number;
      length: number;
      speed: number;
      angle: number;
      opacity: number;
      fadeSpeed: number;

      constructor() {
    // Realistic planets with textures
    class Planet {
      centerX: number;
      centerY: number;
      x: number;
      y: number;
      radius: number;
      colors: { light: string; mid: string; dark: string; glow: string };
      speed: number;
      angle: number;
      orbitRadius: number;
      rotationSpeed: number;
      rotation: number;
      details: Array<{ angle: number; distance: number; size: number; opacity: number }>;

      constructor(x: number, y: number, radius: number, colors: { light: string; mid: string; dark: string; glow: string }, speed: number, orbitRadius: number, rotationSpeed: number) {
        // Surface details (craters, clouds, etc.)
        this.details.forEach((detail: { angle: number; distance: number; size: number; opacity: number }) => {
          const detailX = Math.cos(detail.angle + this.rotation) * detail.distance;
      drawRings(front: boolean) {
        const ringStart = this.radius * 1.4;
