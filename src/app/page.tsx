// app/page.js
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full min-h-screen flex justify-center flex-col gap-24 p-16">
      <div>
        <h1 className="text-3xl lg:text-5xl font-bold">
          Next.js Without Streaming Loading Handler
        </h1>
      </div>
      <div className="flex flex-col gap-4">
        <div className="mb-10">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Demo Without Streaming Loading Handler
            </h3>
            <p className="w-[50%] mb-4">
              Ini untuk membandingkan dengan demo satunya yang menggunakan
              Suspense dan Loading.js untuk handling fallback jika page sedang
              streaming atau proses rendering data di server
            </p>
          </div>
          <Link href="/streaming-no-handler" prefetch={false}>
            <Button size="lg" className="cursor-pointer">
              Without Suspense & Loading Handling
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
