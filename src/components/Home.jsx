
import {Mail} from "lucide-react"
import img from "../assets/img.jpg"
const Home = () => {
    return (
        <div className="flex flex-col-reverse md:flex-row justify-center items-center md:my-32 my-10" id="Home">
            <div className="flex flex-col">
                <h1 className="text-5xl md:text-6xl font-bold text-center md:text-left mt-4 md:mt-0">Bonjour, <br />je suis{""}
                <span className="text-accent"> ABdev</span>
                </h1>
                <p className="my-4 text-md text-center md:text-left">
                    je suis un dévéloppeur junior
                    <br />
                    je suis étudiant en 3ème année génie informatique 
                    <br />
                    à l'ecole nationale superieure polytechnique de yaoundé
                    <br />
                    j'utilise react et java .
                    Contactez-moi si vous avez besoin de mes services.
                </p>
                <a href="https://mail.google.com/mail" className="btn btn-accent w-fit">
                    <Mail className="m-5 h-5"/>
                    Contactez-moi 
                </a>
            </div>

            <div  className="md:ml-60">
                 <img src={img} alt="" className="w-96 h-96 object-cover border-8 border-accent shadow-xl" style={{
                    borderRadius:"30% 70% 70% 30% / 67% 62% 38% 33%"
                 }}/>
            </div>
        </div>
    )
}

export default Home;
