import CustomTable, {
  type GenericColumn,
} from "./Component/CustomTable/CustomTable";
import { Cell } from "./Component/CustomTable/Cell";
import styles from "./Component/CustomTable/CustomTable.module.css";

type ExampleRow = {
  name: string;
  rating: number;
  popularity: number;
  status: string;
  section?: string;
};

function App() {
  const data: ExampleRow[] = [
    // Section 1 - Produits électroniques
    {
      name: "iPhone 15 Pro",
      rating: 5,
      popularity: 5,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "MacBook Air M3",
      rating: 4,
      popularity: 4,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "iPad Pro",
      rating: 4,
      popularity: 3,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "AirPods Pro",
      rating: 4,
      popularity: 4,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "iPhone 15 Pro",
      rating: 5,
      popularity: 5,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "MacBook Air M3",
      rating: 4,
      popularity: 4,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "iPad Pro",
      rating: 4,
      popularity: 3,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "AirPods Pro",
      rating: 4,
      popularity: 4,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "iPhone 15 Pro",
      rating: 5,
      popularity: 5,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "MacBook Air M3",
      rating: 4,
      popularity: 4,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "iPad Pro",
      rating: 4,
      popularity: 3,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "AirPods Pro",
      rating: 4,
      popularity: 4,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "iPhone 15 Pro",
      rating: 5,
      popularity: 5,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "MacBook Air M3",
      rating: 4,
      popularity: 4,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "iPad Pro",
      rating: 4,
      popularity: 3,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "AirPods Pro",
      rating: 4,
      popularity: 4,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "iPhone 15 Pro",
      rating: 5,
      popularity: 5,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "MacBook Air M3",
      rating: 4,
      popularity: 4,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "iPad Pro",
      rating: 4,
      popularity: 3,
      status: "Actif",
      section: "Électronique",
    },
    {
      name: "AirPods Pro",
      rating: 4,
      popularity: 4,
      status: "Actif",
      section: "Électronique",
    },

    // Section 2 - Vêtements
    {
      name: "T-shirt Premium",
      rating: 3,
      popularity: 4,
      status: "Actif",
      section: "Vêtements",
    },
    {
      name: "Jean Slim",
      rating: 4,
      popularity: 3,
      status: "Actif",
      section: "Vêtements",
    },
    {
      name: "Veste en cuir",
      rating: 5,
      popularity: 2,
      status: "Inactif",
      section: "Vêtements",
    },
    {
      name: "Sneakers Running",
      rating: 4,
      popularity: 4,
      status: "Actif",
      section: "Vêtements",
    },

    // Section 3 - Maison & Jardin
    {
      name: "Cafetière automatique",
      rating: 4,
      popularity: 3,
      status: "Actif",
      section: "Maison",
    },
    {
      name: "Aspirateur robot",
      rating: 3,
      popularity: 4,
      status: "Actif",
      section: "Maison",
    },
    {
      name: "Lit king size",
      rating: 4,
      popularity: 2,
      status: "Actif",
      section: "Maison",
    },

    // Section 4 - Sports & Loisirs
    {
      name: "Vélo électrique",
      rating: 5,
      popularity: 3,
      status: "Actif",
      section: "Sports",
    },
    {
      name: "Raquette tennis",
      rating: 3,
      popularity: 2,
      status: "Inactif",
      section: "Sports",
    },
    {
      name: "Tapis de course",
      rating: 4,
      popularity: 3,
      status: "Actif",
      section: "Sports",
    },

    // Produits sans section
    {
      name: "Produit générique 1",
      rating: 2,
      popularity: 1,
      status: "Inactif",
    },
    { name: "Produit générique 2", rating: 3, popularity: 2, status: "Actif" },
  ];

  const columns: GenericColumn<ExampleRow>[] = [
    {
      accessorKey: "name",
      header: "Nom",
      sortable: true,
      cell: ({ getValue }) => (
        <Cell
          variant="text"
          text={getValue<string>()}
          className={styles.fontSemibold}
        />
      ),
    },
    {
      accessorKey: "rating",
      header: "Évaluation",
      sortable: true,
      cell: ({ getValue }) => (
        <Cell variant="star" count={getValue<number>()} />
      ),
    },
    {
      accessorKey: "popularity",
      header: "Popularité",
      sortable: true,
      cell: ({ getValue }) => (
        <Cell variant="earth" count={getValue<number>()} />
      ),
    },
    {
      accessorKey: "status",
      header: "Statut",
      sortable: true,
      cell: ({ getValue }) => (
        <Cell
          variant="text"
          text={getValue<string>()}
          className={
            getValue<string>() === "Actif"
              ? styles.statusActive
              : styles.statusInactive
          }
        />
      ),
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">
        Exemple d'utilisation du composant Cell avec sections
      </h1>
      <CustomTable
        rows={data}
        columns={columns}
        title="Tableau avec sections sticky et tri"
        height={600}
      />
    </div>
  );
}

export default App;
