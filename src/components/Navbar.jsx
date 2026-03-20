
import {Container} from "lucide-react"
const Navbar = () => {
    return (
        <div className='flex justify-center  md:justify-between items-center p-4'>
            <a href="#"
            className='flex items-center font-bold text-3xl md:text-xl'>
               <Container className='mr-2' /> 
               AB
               <span className='text-success font-bold'>DEV</span>
            </a>
            <ul className='hidden md:flex space-x-4'>
               <li>
                <a href="#Home" className='btn btn-sm  btn-soft btn-success'>
                    Acceuil
                </a>
                <a href="#About" className='btn btn-sm btn-soft btn-success '>
                    A propos
                </a>
                <a href="#Experience" className='btn btn-sm btn-soft btn-success '>
                    Mes expériences
                </a>
                <a href="#Projects" className='btn btn-sm btn-soft btn-success'>
                    Mes Projets
                </a>
               </li>
            </ul>
        </div>
    )
}

export default Navbar;
