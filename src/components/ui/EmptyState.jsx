import Card from "./Card";

export default function EmptyState({ message }) {
  return (
    <Card className="text-center text-slate-400">
      {message}
    </Card>
  );
}