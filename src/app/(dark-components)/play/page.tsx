export default function Playground() {
  return (
    <div className="min-h-screen bg-zinc-900 flex items-center justify-center">
      <div className="flex flex-col gap-4">
        <h2 className="text-2xl text-white">Grid Boii</h2>

        <div className="aspect-square size-[40rem] border border-zinc-800">
          <div className="flex"></div>
        </div>
      </div>
    </div>
  );
}

const box = () => {
  return <div className="size-16"></div>;
};
