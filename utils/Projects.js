import cookbook from "../public/projects/cookbook.png"
import jobzone from "../public/projects/jobzone.png"
import curr from "../public/projects/curr.png"
import apj from "../public/projects/apj.png"


const PROJECTS = [
    {
        type:"web",  // web || app 
        name:"CookBook",
        info:"CookBook is a comprehensive recipe organizer and meal planner available on Web platforms .",
        repo:"hifhdfi",
        live_url:"hddfudf",
        status:"complete",
        image_url:cookbook.src,
        technology :["React.js","taiwind","node.js","Mongo db","Vercel","+more"]
    },
    {
        type:"web",  // web || app 
        name:"JOBZONE",
        info:"Job Zone is a responsive and interactive web application that helps users browse and search for job listings. The platform is built using HTML, CSS, and JavaScript to provide a seamless and intuitive experience. Users can  filter job roles, view job details, and apply for jobs through a clean, modern interface.",
        repo:"hifhdfi",
        live_url:"hddfudf",
        status:"complete",
        image_url:jobzone.src,
        technology :["HTML","CSS","JavaScript","adzuna-API","Vercel"]
    },
    {
        type:"web",  // web || app 
        name:"Currency-Converter",
        info:"A currency converter application enables users to input an amount in one currency and convert it to another based on current exchange rates. The application fetches real-time data from a currency exchange API and displays the converted amount instantly.",
        repo:"hifhdfi",
        live_url:"hddfudf",
        status:"complete",
        image_url:curr.src,
        technology :["HTML","CSS","JavaScript","Vercel"]
    },
     {
        type:"web",  // web || app 
        name:"Apj-Abdul-Kalam",
        info:"Designed a FRONT-END project",
        repo:"hifhdfi",
        live_url:"hddfudf",
        status:"complete",
        image_url:apj.src,
        technology :["HTML","CSS"]
    },
]


export default PROJECTS;