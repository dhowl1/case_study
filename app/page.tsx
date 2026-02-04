import { ChatInterface } from "@/components/ui/chat/ChatInterface";


export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-[800px]">
        <ChatInterface />


      </div>
    </main>
  );
}
