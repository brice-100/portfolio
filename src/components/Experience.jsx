import Title from "./Title";
import imgHTML from "../assets/techno/html.png";
import imgCSS from "../assets/techno/css.png";
import imgJS from "../assets/techno/js.png";
import imgREACT from "../assets/techno/react.png";
import imgJAVA from "../assets/techno/java.png";
import imgVERCEL from "../assets/techno/vercel.png";
import imgTAILWIND from "../assets/techno/tailwind.png";
import imgFIREBASE from "../assets/techno/firebase.png";
import imgMYSQL from "../assets/techno/sql.png";
import imgGIT from "../assets/techno/git.png";
import imgGITHUB from "../assets/techno/github.png";

const skills = [
    {id:1, name:"HTML", image: imgHTML},
    {id:2, name:"CSS", image: imgCSS },
    {id:3, name:"Javascript", image: imgJS },
    {id:4, name:"React", image: imgREACT },
    {id:5, name:"java", image: imgJAVA },
    {id:6, name:"tailwind CSS", image: imgTAILWIND },
    {id:7, name:"vercel", image: imgVERCEL },
    {id:8, name:"firebase", image: imgFIREBASE },
    {id:9, name:"mysql", image: imgMYSQL },
     {id:10, name:"git", image: imgGIT },
      {id:11, name:"github", image: imgGITHUB },
]

const Experience = () => {
    return (
        <div id="Experience">
            <Title title="Experiences" />

            <div>
                 <div className="flex flex-wrap gap-4 justify-center items-center md:w-1/3 mt-4 md:mt-0">
                    {skills.map((skill) => (
                         <div key={skill.id} className=" flex justify-center items-center flex-col">
                            <div className="w-25 h-24 p-2 rounded-full border-2 border-accent">
                                <img src={skill.image} alt={skill.name}  className="object-cover  rounded-full h-full w-full"/>
                            </div>
                            <span className="mt-2 text-sm">{skill.name}</span>
                         </div>
                    ))}
                 </div>

                 <div className="md:ml-4 flex flex-col space-y-4">
                   
                 </div>
            </div>
        </div>
    )
}

export default Experience;
