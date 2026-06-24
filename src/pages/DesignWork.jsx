import ProjectCard from '../components/ProjectCard';
import '../styles/DesignWork.css';

const projects = [
  {
    title: 'ToEU',
    image: '/images/toeu.png',
    alt: 'ToEU',
    description:
      'ToEU is a job site created for Americans looking for work abroad. ToEU is a project created for GD 405 at Penn State. I was tasked with creating a business and choosing my own deliverables.',
    pdfLink: '/project_PDF/TOEU_PRESENTATION.pdf',
  },
  {
    title: 'Botanica Divinia',
    image: '/images/tarot.png',
    alt: 'Daily Tarot',
    description:
      'Botanica Divinia is a daily tarot reading app with a botanical twist. Botanica Divinia is a project created for GD 405 at Penn State. I was tasked with creating a content driven periodical.',
    pdfLink: '/project_PDF/botanica_divinia_presentation.pdf',
  },
  {
    title: 'Personal Brand',
    image: '/images/personal_brand.png',
    alt: 'Personal Brand',
    description:
      'This is my personal branding project part of which is this website itself. This is a project created for GD 405 at Penn State. I was tasked with creating a logo, website, business card, and promotional item.',
    pdfLink: '/project_PDF/Personal_Brand_Presentation.pdf',
  },
  {
    title: 'ShareMyBook',
    image: '/images/sharemybook.png',
    alt: 'ShareMyBook',
    description:
      'ShareMyBook is a book sharing website that allows users to borrow books, create book clubs, and engage with the book community. This was my capstone project for my Computer Science major. Beyond assisting in front-end development I designed all aspects of the project. Please note an NDA was signed for this project so linked below is the Learning Factory page for our project.',
    pdfLink: null,
  },
  {
    title: 'Plant Based',
    image: '/images/plant-based.png',
    alt: 'Plant Based',
    description:
      'This was a project in which I was tasked with creating an environmental instagram post. I chose to focus on plant-based meat as my avenue of environmental information. This was a project created for GD 107 at Penn State.',
    pdfLink: '/project_PDF/Mazzoni_Emma_Mockup.pdf',
  },
  {
    title: 'Vinyls',
    image: '/images/vinyls.png',
    alt: 'Vinyls',
    description:
      'This was a project where I was tasked with marketing an object of my choice to a non-typical audience. I chose to market vinyl records to young adults. This was an audience-based research project created for GD 107 at Penn State.',
    pdfLink: '/project_PDF/Mazzoni_Emma_brochure.pdf',
  },
];

export default function DesignWork() {
  return (
    <div className="window-container">
      {projects.map((project) => (
        <ProjectCard key={project.title} {...project} />
      ))}
    </div>
  );
}
