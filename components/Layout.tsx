
import React from 'react';

// For this specific aqi.in style interface, the layout is integrated into the dashboard view.
// We keep this file to avoid breaking imports but it will act as a transparent wrapper if used.
export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>{children}</>
);
