import React, { ReactNode } from 'react';
import { ThirdwebProvider as ThirdwebSDKProvider } from "thirdweb/react";
import { ThirdwebContextProvider } from "./ThirdwebContext";

export { useThirdweb } from "./ThirdwebContext";

export function ThirdwebProvider({ children }: { children: ReactNode }) {
  return (
    <ThirdwebSDKProvider>
      <ThirdwebContextProvider>{children}</ThirdwebContextProvider>
    </ThirdwebSDKProvider>
  );
}
