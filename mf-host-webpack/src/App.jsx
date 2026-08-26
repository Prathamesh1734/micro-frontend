import React, { Suspense } from "react";
const RemoteButton = React.lazy(() => import("mf_remote/Button"));

function App() {
  return (
    <div>
      <h1>Host app</h1>
      <Suspense fallback={<div>Loading remote app...</div>}>
        <RemoteButton />
      </Suspense>
    </div>
  );
}

export default App;
