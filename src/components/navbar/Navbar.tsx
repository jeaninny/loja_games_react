import { Link } from "react-router-dom"
import { GameControllerIcon, MagnifyingGlassIcon, ShoppingCartIcon, UserIcon } from "@phosphor-icons/react"

function Navbar() {


    return (
        <>
            <div className='w-full flex py-4
            			   bg-slate-800 text-white'>

                <div className="w-full flex justify-between items-center px-8 text-lg">

                    <Link to="/home" className="flex items-center gap-2 text-2xl font-bold">
                        <GameControllerIcon size={32} />
                        LOJA DE GAMES
                    </Link>

                    <div className="flex gap-2">
                        <input
                            type="text"
                            className="border rounded px-20 bg-white text-black"
                        />
                        <button className="flex">
                            <MagnifyingGlassIcon size={32} weight="bold" color="#0f766e" />
                        </button>
                    </div>


                    <div className='flex gap-4'>
                        Produtos
                        <Link to='/categorias' className='hover:underline'>Categorias</Link>
                        <Link to='/cadastrarcategoria' className='hover:underline'>Cadastrar Categoria</Link>
                        <UserIcon size={32} />
                        <ShoppingCartIcon size={32} />
                    </div>

                </div>
            </div>
        </>
    )
}

export default Navbar