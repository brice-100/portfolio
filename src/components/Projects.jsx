import Title from "./Title";
import weather from "../assets/projects/weather.PNG";
import gestionnaire1 from "../assets/projects/gestionnaire1.PNG";
import maison from "../assets/projects/maison.PNG";
import { Github } from 'lucide-react';

const projects = [
    {
        id:1,
        title:'Gestionnaires de notes',
        description:' plateforme de gestion de notes d/un lycée  ',
        technologies:['HTML','CSS','javascript','firebase'],
        repoLink:'https://github.com/brice-100/gestionnaires-notes',
        image:gestionnaire1,
    },
    {
        id:2,
        title:'WeatherApp',
        description:'application web permettant de consulter la météo en temps réel ',
        technologies:['HTML','CSS','javascript', 'firebase'],
        repoLink:'https://github.com/brice-100/weatherApp',
        image:weather,
    },
     {
        id:3,
        title:'Loginfind',
        description:'appication web permettant de trouver rapidement un logement au cameroun',
        technologies:['tailwind CSS','React','firebase'],
        repoLink:'https://github.com/brice-100/App-logement',
        image:maison,
    },
]

const Projects = () => {
    return (
        <div className="mt-10" id="Projects">
            <Title title="Mes Projets"/>

            <div className="grid md:grid-cols-3 gap-4">
                {
                    projects.map((project) =>(
                         <div key={project.id} className="bg-base-300 p-5 h-fit rounded-xl shadow-lg">
                            <img 
                            src={project.image}
                             alt={project.title}
                             className="w-full rounded-xl h-56 object-cover" />
                             <div>
                                <h1 className="my-2 font-bold">
                                    {project.title}
                                </h1>
                                <p className="text-sm">{project.description}</p>
                             </div>

                             <div className="flex flex-wrap gap-2 my-3">
                                {project.technologies.map((tech) => (
                                    <span className="badge badge-accent badge-sm">
                                        {tech}
                                    </span>
                                ))}
                             </div>
                             <div>
                                <a  className=" btn btn-neutral w-1/3 " href={project.repoLink}>
                                     <Github className="w-4"/>
                                </a>
                             </div>
                         </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Projects;
