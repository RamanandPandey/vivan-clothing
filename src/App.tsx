import { SiteLayout } from "./components/SiteLayout";
import { VivanFoundation } from "./components/VivanFoundation";
import { CatalogPreview } from "./components/CatalogPreview";

export function App() {
  return (
    <SiteLayout>
      <VivanFoundation />
      <CatalogPreview />
    </SiteLayout>
  );
}

export default App;