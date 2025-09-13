import one from '../assets/svg/projects/one.svg'
import two from '../assets/svg/projects/two.svg'
import three from '../assets/svg/projects/three.svg'
import four from '../assets/svg/projects/four.svg'
import five from '../assets/svg/projects/five.svg'
import six from '../assets/svg/projects/six.svg'
import seven from '../assets/svg/projects/seven.svg'
import eight from '../assets/svg/projects/eight.svg'


export const projectsData = [
    {
        id: 1,
        projectName: 'Cough detection app',
        projectDesc: 'Built a mobile app using machine learning to detect and classify cough sounds in real-time for early health monitoring.',
        tags: ['React Native','TensorFlow Lite', 'Python (training)', 'Firebase', 'Android SDK'],
        image: one
    },
    {
        id: 2,
        projectName: 'Bug Detection Web App',
        projectDesc: 'Developed a web application that analyzes source code to detect bugs and vulnerabilities using static code analysis and AI-based pattern recognition.',
        tags: ['React',' Django', 'Angular', ' Node'],
        image: two
    },
    {
        id: 3,
        projectName: 'Weather Forecast Dashboard',
        projectDesc: 'Created a responsive weather app with real-time API data fetching, temperature toggles, and local storage for favorite locations.',
        tags: ['React', 'OpenWeather Map API',' Bootstrap'],
        image: three
    },
    {
        id: 4,
        projectName: 'Admin Dashboard UI',
        projectDesc: 'Developed a modular admin dashboard template with live charts, dynamic tables, and responsive layout using Tailwind.',
        tags: ['Vue.js',' Chart.js', 'TailwindCSS'],
        image: four
    },
    {
        id: 5,
        projectName: 'RESTful API for Blog System',
        projectDesc: 'Designed and built a secure RESTful API for a blogging platform with CRUD operations, token-based authentication, and rate limiting.',
        tags: ['Node.js', 'Express', 'MongoDB', 'JWT'],
        image: five
    },
    {
        id: 6,
        projectName: 'Employee Management System',
        projectDesc: 'Developed a web-based application using PHP and MySQL to manage employee records with features like CRUD operations, search, and role-based access control.',
        tags: ['PHP  MySQL HTML, CSS, JavaScript Bootstrap PHP Sessions XAMPP/WAMP'],
        image: six
    },
    {
        id: 7,
        projectName: 'Stock Market App',
        projectDesc: 'A simple stock market API app',
        tags: ['React', 'Redux', 'Bootstrap'],
        image: seven
    },
    {
        id: 8,
        projectName: 'E-Commerce Product Page (Frontend Only)',
        projectDesc: 'Developed a product listing and cart UI with dynamic filters, product details modal, and interactive animations.',
        tags: [ 'React','CSS Grid', 'LocalStorage'],
        image: eight
    },
]


// Do not remove any fields.
// Leave it blank instead as shown below

/* 
{
    id: 1,
    projectName: 'Car Pooling System',
    projectDesc: '',
    tags: ['Flutter', 'React'],
    code: '',
    demo: '',
    image: ''
}, 
*/