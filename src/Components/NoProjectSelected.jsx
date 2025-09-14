import NoProjectPhoto from '../assets/no-projects.png';
import Buttons from './Buttons.jsx';

export default function NoProjectSelected({onStartAddProject})
{
    return (

        <div className="mt-24 text-center w-2/3">
            <img src= {NoProjectPhoto} alt='No Project Assigned/Listed' className='w-16 h-16 object-contain mx-auto' />
            <h2 className='text-xl font-bold text-stone-500 my-4'> No Project Selected</h2>
            <p className='text-stone-400 mb-4'>Select a project or Get Started with New One</p>
            <p className='mt-8'></p>
            <p>
                <Buttons onClick = {onStartAddProject}>Create new project</Buttons>
            </p>
        </div>


    );
}