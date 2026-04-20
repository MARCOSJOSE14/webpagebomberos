import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Efectivo = {
  id: number;
  nombre: string;
  cargo: string;
  codigo: string | null;
  fotoUrl: string | null;
};

async function getEfectivos(): Promise<Efectivo[]> {
  try {
    const res = await fetch("http://localhost:3001/personal", { cache: "no-store" });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function AdminPersonalPage() {
  const efectivos = await getEfectivos();

  return (
    <div>
      <h1 className="text-2xl font-black text-fire mb-6">Personal</h1>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>#</TableHead>
              <TableHead>Cargo</TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Código</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {efectivos.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-gray-400 py-8">
                  Sin datos. Asegúrate que el backend esté corriendo.
                </TableCell>
              </TableRow>
            ) : (
              efectivos.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="text-gray-400">{e.id}</TableCell>
                  <TableCell className="font-medium text-fire">{e.cargo}</TableCell>
                  <TableCell>{e.nombre || <span className="text-gray-300 italic">Sin asignar</span>}</TableCell>
                  <TableCell>{e.codigo || "—"}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
