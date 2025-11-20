import {fetchProducts} from "@/utils/mockApi";
import ProductTable from "./produk/produckTable";

export default async function Page() {
    const products = await fetchProducts()

    return(
        <div className="p-8 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-center">Daftar Produk</h1>
            
            <ProductTable products={products}/>
        </div> 
    )
}