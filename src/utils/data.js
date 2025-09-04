import {
    FaReact,
    FaHtml5,
    FaCss3,
    FaFacebook,
    FaLinkedin,
    FaBootstrap,
    FaGithub,
    FaCode
 } from "react-icons/fa";

 import { BiLogoJavascript } from "react-icons/bi";

 import { VscVscode } from "react-icons/vsc";

 import { FaGitAlt } from "react-icons/fa6";
 
 import { RiTailwindCssFill } from "react-icons/ri";

import  PROJECT_IMG_1 from '../assets/images/amazon.c439e0362df658af7588.jpg'
import  PROJECT_IMG_2 from '../assets/images/image17.d65bbf3bb38a02bfa27e.jpg'
import  PROJECT_IMG_3 from '../assets/images/movies.565b4ce4e152a4c30f81.jpg'
import  PROJECT_IMG_4 from '../assets/images/image15.3f7bca856cb026599532.jpg'
import  PROJECT_IMG_5 from '../assets/images/img-5.png'
import  PROJECT_IMG_6 from '../assets/images/img-card.png'






 export const MENU_LINKS = [
    {id:'01' , label: 'Home', offset:-100, to:'hero' },
    {id:'02' , label: 'Skills', offset:-80, to:'skills' },
    {id:'03' , label: 'About Me', offset:-80, to:'about' },
    {id:'04' , label: 'Projects', offset:-80, to:'projects' },
    {id:'05' , label: 'Contact', offset:-80, to:'contact' },
 ]



 export const STATS = [
    {id: '01' ,count: '10', label: 'Years of \nExperience'},
    {id: '02' ,count: '12', label: 'Certfications \nEarned'},
    {id: '03' ,count: '43', label: 'Projects \nCompleted'},
    {id: '04' ,count: '37', label: 'Happy \nClients'},
 ]


 export const SKILL_TABS = [
    {id: '01' , label: 'All', value: 'all'},
    {id: '02' , label: 'Frontend', value: 'frontend'},
    {id: '04' , label: 'Tools', value: 'tools'},
 ]


 export const Skills=[
    {
        id: '01',
        icon:  FaReact,
        skills: 'React Js',
        type: 'frontend',
        description: '🎨⚡I enjoy building interactive and responsive web apps with React.'
    },
    {
        id: '02',
        icon:  FaHtml5,
        skills: 'Html',
        type: 'frontend',
        description: '🏗️Building the foundation of the web with clean and semantic HTML.'

    },
    {
        id: '03',
        icon:  FaCss3,
        skills: 'Css',
        type: 'frontend',
        description: '🎨Designing stylish and responsive interfaces with CSS.'

    },
    {
        id: '04',
        icon:  BiLogoJavascript,
        skills: 'JavaScript',
        type: 'frontend',
        description: '⚡Adding interactivity and dynamic behavior to web pages with JavaScript'

    },
    {
        id: '05',
        icon:  FaGitAlt,
        skills: 'Git & Github',
        type: 'tools',
        description: '🔗Managing code efficiently and collaborating seamlessly using Git & GitHub.'

    },
    {
        id: '06',
        icon:  VscVscode,
        skills: 'Visual Studio Code',
        type: 'tools',
        description: '💻Writing and debugging code efficiently with Visual Studio Code.'

    },
    {
        id: '07',
        icon:  FaBootstrap,
        skills: 'Bootstrap',
        type: 'tools',
        description: '📱💻Building responsive and mobile-first interfaces with Bootstrap.'

    },
    {
        id: '08',
        icon:  RiTailwindCssFill,
        skills: 'Tailwind',
        type: 'tools',
        description: '🎨⚡Designing modern and responsive interfaces with Tailwind CSS.'

    },
 ]


 export const ABOUT_ME ={
        content: 'I’m a Front-End Developer who loves turning ideas into responsive and user-friendly web experiences. With hands-on skills in HTML5, CSS3, JavaScript (ES6+), React.js, Bootstrap, and Tailwind CSS, I enjoy crafting clean, modern, and interactive interfaces.',                
                 socialLinks:[
                    {id: '01', label:'Facebook', icon:FaFacebook, link:'https://www.facebook.com/nada.mohamd.54966?locale=ar_AR'},
                    {id: '02', label:'Linkedin', icon:FaLinkedin, link:'https://www.linkedin.com/in/nada-mohamed-frontend-developer/'},
                    {id: '03', label:'Github', icon:FaGithub, link:'https://github.com/nada-mohamed-3'},
                 ],
        
        email: 'nadamoamed448@gmail.com',
        phone: '01154217995'
 }


 export const PROJECTS = [
    {
        id: '01',
        title: 'Amazon Ecommerce',
        image: PROJECT_IMG_1,
        tags: ['React', 'Tailwind'],
        codeLink:'https://github.com/nada-mohamed-3/amazon-ecommerce',
        link:'https://nada-amazon-ecommerce.netlify.app/'
    },
    {
        id: '02',
        title: 'FreshCart-E-commerce-Store',
        image: PROJECT_IMG_6,
        tags: ['React', 'Tailwind'],
        codeLink:'https://github.com/nada-mohamed-3/FreshCart-E-commerce-Store',
        link:'https://fresh-card.netlify.app/',
    },
    
    {
        id: '03',
        title: 'Movies App Master',
        image: PROJECT_IMG_3,
        tags: ['Html', 'Css','Bootstrap'],
        codeLink:'https://github.com/nada-mohamed-3/Movies-App-master',
        link:'https://nada-mohamed-3.github.io/Movies-App-master/'
    },
    {
        id: '04',
        title: 'Landing Page VivaDecor',
        image: PROJECT_IMG_4,
        tags: ['Html', 'Css','Bootstrap'],
        codeLink:'https://github.com/nada-mohamed-3/Interior-Design-Website-UI-Template--Community',
        link:'https://nada-mohamed-3.github.io/Interior-Design-Website-UI-Template--Community/',
    },
    {
        id: '05',
        title: 'Bookmarker',
        image: PROJECT_IMG_5,
        tags: ['Html', 'Css','js'],
        codeLink:'https://github.com/nada-mohamed-3/bookmarker',
        link:'https://nada-mohamed-3.github.io/bookmarker/',
    },
    {
        id: '06',
        title: 'Landing Page',
        image: PROJECT_IMG_2,
        tags: ['Html', 'Css'],
        codeLink:'https://github.com/nada-mohamed-3/Landing-page-for-Solar-comapny',
        link:'https://nada-mohamed-3.github.io/Landing-page-for-Solar-comapny/'
    },
    ]