export interface SeatPosition {
  id: string;
  x: number;
  z: number;
  row: number;
  col: number;
}

export interface LayoutConfig {
  rows: number;
  cols: number; // e.g., 2+2 or 1+2
  seatPitch: number; // distance between rows (mm)
  aisleWidth: number; // (mm)
  totalTargetSeats: number;
}

export const generateLayout = (config: LayoutConfig): SeatPosition[] => {
  const seats: SeatPosition[] = [];
  const { totalTargetSeats, cols, seatPitch } = config;
  
  // Logic to determine row count based on target seats and column configuration
  const rowsNeeded = Math.ceil(totalTargetSeats / cols);
  
  for (let r = 0; r < rowsNeeded; r++) {
    for (let c = 0; c < cols; c++) {
      if (seats.length >= totalTargetSeats) break;
      
      // Calculate 3D coordinates (simplified for meter scale in Three.js)
      // Assuming row spacing in meters (e.g., 800mm = 0.8m)
      const zPos = r * (seatPitch / 1000);
      const xPos = c * 0.8; // default seat width + gap
      
      seats.push({
        id: `seat-${r}-${c}`,
        x: xPos,
        z: zPos,
        row: r,
        col: c
      });
    }
  }
  
  return seats;
};

export const calculateErgonomics = (torsoAngle: number): "Optimal" | "Suboptimal" | "Critical" => {
  if (torsoAngle >= 22 && torsoAngle <= 27) return "Optimal";
  if (torsoAngle > 18 && torsoAngle < 35) return "Suboptimal";
  return "Critical";
};
