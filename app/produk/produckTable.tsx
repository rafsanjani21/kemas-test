"use client";

import {useState, useMemo} from "react";

export default function ProductTable({products}: {products:any[]}) {
    const [search, setSearch] = useState("");
    const [page, setPage]= useState(1);
    const itemsPerPage = 10;

    const filtered = useMemo(() => {
        return products.filter((p)=>
        p.name.toLowerCase().includes(search.toLowerCase())
        );
    }, [search, products]);

    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const start=(page - 1) * itemsPerPage;
    const currentItems=filtered.slice(start, start + itemsPerPage);

    const changePage=(newPage:number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setPage(newPage);
        }
    };

    return(
        <div className="bg-slate-100 p-4 rounded-lg shadow">
            <input 
                type="text"
                placeholder="Cari Produk"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="block w-full mb-4 rounded-lg p-2 shadow-md"
            />

            <div className="overflow-x-auto shadow-md rounded-lg">
                <table className="min-w-full bg-white">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="py-2 px-4 border-b">ID</th>
                            <th className="py-2 px-4 border-b">Nama Produk</th>
                            <th className="py-2 px-4 border-b">Kategori</th>
                            <th className="py-2 px-4 border-b">Harga</th>
                            <th className="py-2 px-4 border-b">Stok</th>
                            </tr>
                    </thead>
                    <tbody>
          {currentItems.map((p) => (
            <tr key={p.id}>
              <td className="p-2 border">{p.id}</td>
              <td className="p-2 border">{p.name}</td>
              <td className="p-2 border">{p.category}</td>
              <td className="p-2 border">{p.price}</td>
              <td className="p-2 border">{p.stock}</td>
            </tr>
          ))}
        </tbody>
        </table>
        </div>
          <div className="flex justify-between mt-4">
            <button
              onClick={() => changePage(page - 1)}
              disabled={page === 1}
              className="px-4 py-2 bg-blue-500 text-sm text-white rounded disabled:bg-gray-300"
            >
              Sebelumnya
            </button>
            <span className="self-center text-sm mx-4">
              Halaman {page} dari {totalPages}
            </span>
            <button
              onClick={() => changePage(page + 1)}
              disabled={page === totalPages}
              className="px-4 py-2 bg-blue-500 text-sm text-white rounded disabled:bg-gray-300"
            >
              Berikutnya
            </button>
          </div>
                        </div>
    );

}