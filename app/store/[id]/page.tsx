import { Chrome } from "@/components/Chrome";
import { StoreDetail } from "@/components/StoreDetail";
import { STORES } from "@/data/mock";

export function generateStaticParams() {
  return STORES.map(s => ({ id: s.id }));
}

export default function StorePage({ params }: { params: { id: string } }) {
  return (
    <Chrome>
      <StoreDetail id={params.id} />
    </Chrome>
  );
}
