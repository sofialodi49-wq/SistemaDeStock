
export const BASE_URL = "http://localhost:8080/api"; // en el celular: la IP de tu PC

export interface Dimension {
  id: number;
  altura: number;
  ancho: number;
  espesor: number;
}

export interface Categoria {
  id: number;
  tipo: string;
  desc: string;
}

export interface Producto {
  id: number;
  nombre: string;
  marca: string;
  precioprov: number;
  precioventa: number;
  categoria: Categoria;
  dim: Dimension;
  color: string;
  cantidad: number;
}


export function crud<T>(endpoint: string){
  return{
    
    findAll: async(): Promise<T[]> =>{
    const res= await fetch (`${BASE_URL}${endpoint}`);
    if(!res.ok) throw new Error (`Error Http: (${res.status})`);
    return res.json();
  },

  search: async(query :string):Promise<T[]> => {
    const res = await fetch (`${BASE_URL}${endpoint}/search?name=${encodeURIComponent(query)}`)
    if(!res.ok) throw new Error (`Error HTTP: (${res.status})`);
    return res.json();
  },

  create: async(data: Partial<T>):Promise<T> =>{
    const res = await fetch(`${BASE_URL}${endpoint}`,{
      method: "POST",
      headers:{"content-type":"application/json"},
      body: JSON.stringify(data),
    });
    if(!res.ok) throw new Error (`Error al crear: (${res.status})`);
    return res.json();},

  }}

  export const ProductoApi = crud<Producto>("/Producto");