import { generateVoucherCode } from "@/lib/voucher";

export default function Home() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Welcome to VoucherApp</h1>
      <p>
        Sample voucher: <span className="font-mono">{generateVoucherCode()}</span>
      </p>
    </section>
  );
}
