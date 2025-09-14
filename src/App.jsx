import React from "react";
import { useState } from "react";
import NewProject from "./Components/NewProject.jsx";
import NoProjectSelected from "./Components/NoProjectSelected.jsx";
import ProjectSidebar from "./Components/ProjectsSidebar.jsx";
import SelectedProject from "./Components/SelectedProject.jsx";

function App() {

  const [selectProject, setSelectProject] = useState(
    {
      selectedProjectId : undefined,
      projects : [],
      tasks: []
    }
  );

  function handleAddTasks(text)
  {
    setSelectProject(prevState => {
       const taskId = Math.random();
      const newTask = {

         
          text: text,
          projectId : prevState.selectedProjectId,
          id : taskId
      };

      return{
        ...prevState,
       
        tasks : [newTask, ...prevState.tasks]
      }
        });
  }

  function handleDeleteTasks(id)
  {
      setSelectProject(prevState => {
      return{
        ...prevState,
        
        tasks: prevState.tasks.filter((task) => task.id !== id)
        
      };
    });
  }

  function handleAddStartProject()
  {
    setSelectProject(prevState => {
      return{
        ...prevState,
        selectedProjectId: null
        
      }
    });
  }

  function handleCancelAddProject()
  {
    setSelectProject(prevState => {
      return{
        ...prevState,
        selectedProjectId: undefined
        
      }
    });
  }

  function handleAddProject(projectData)
  {
    setSelectProject(prevState => {
       const projectId = Math.random();
      const newProject = {

         
          ...projectData,
          id : projectId
      };

      return{
        ...prevState,
        selectedProjectId : undefined,
        projects : [...prevState.projects , newProject]
      }
    });
    
  }

  function handleSelectProject(id)
  {
    setSelectProject(prevState => {
      return{
        ...prevState,
        selectedProjectId: id
        
      }
    });
  }

  function handleDeleteProject()
  {
    setSelectProject(prevState => {
      return{
        ...prevState,
        selectedProjectId: undefined,
        projects: prevState.projects.filter((project) => project.id !== prevState.selectedProjectId)
        
      };
    });
  }

  //console.log(selectProject);

    const selectedProject = selectProject.projects.find(project => project.id === selectProject.selectedProjectId);

  let content = <SelectedProject project = {selectedProject} onDelete = {handleDeleteProject} onAddTask={handleAddTasks} onDeleteTask = {handleDeleteTasks} tasks = {selectProject.tasks} />

  if(selectProject.selectedProjectId === null)
  {
    content = <NewProject onAdd={handleAddProject} onCancel={handleCancelAddProject} /> 
  }
  else if(selectProject.selectedProjectId === undefined)
  {
    content =   <NoProjectSelected onStartAddProject = {handleAddStartProject}/>
  }

  return (
    <main className="h-screen my-8 flex gap-8" >
     {/* <h1 className="my-8 text-center text-5xl font-bold">Hello World</h1> */} 

     <ProjectSidebar onStartAddProject = {handleAddStartProject} 
     projects = {selectProject.projects}
     onSelectProject = {handleSelectProject}
     selectedProjectId={selectProject.selectedProjectId}
     
     />
    {content}
   
   
    </main>
  );
}

export default App;
