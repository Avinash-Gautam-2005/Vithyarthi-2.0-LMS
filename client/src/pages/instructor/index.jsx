// import InstructorCourses from "@/components/instructor-view/courses";
// import InstructorDashboard from "@/components/instructor-view/dashboard";
// import { BarChart, Book, LogOut } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Tabs, TabsContent } from "@radix-ui/react-tabs";
// import React,{ useContext, useEffect, useState} from "react";
// import { AuthContext } from "@/context/auth-context";
// import { InstructorContext } from "@/context/instructor-context";
// import { fetchInstructorCourseListService } from "@/services";


// function InstructorDashboardPage() {
//     const[activeTab,setActiveTab]=useState('dashboard');

//     const {resetCredentials}=useContext(AuthContext);

//     const{instructorCoursesList,setInstructorCoursesList} =useContext(InstructorContext);

//     async function fetchAllCourses(){
//         const response = await fetchInstructorCourseListService();
       

//         if(response?.success){
//             setInstructorCoursesList(response?.data)
//         }
//     }




//     useEffect(()=>{
//         fetchAllCourses();

//     },[fetchAllCourses])
    



//     const menuItems=[
//         {
//             icon:BarChart,
//             label: 'Dashboard',
//             value: 'dashboard',
//             component:<InstructorDashboard/> 
//         },
//         {
//             icon:Book,
//             label:'Courses',
//             value:'courses',
//             component:<InstructorCourses  listOfCourses={instructorCoursesList}/>
//         },
//         {
//             icon:LogOut,
//             label:'Logout',
//             value:'logout',
//             component:null
//         },
//     ];

//     function handleLogout(){
//         resetCredentials();
//         sessionStorage.clear();
//     }


//     return  <div className="flex h-full min-h-screen bg-gray-100 ">
//         <aside className="w-64 bg-white shadow-md hidden md:block">
//             <div className="p-4">
//                 <h2 className="text-2xl font-bold mb-4">Instructor View</h2>
//                 <nav>
//                     {
//                         menuItems.map((menuItem)=>(
//                         <Button
//                             className="w-full justify-start mb-2"
//                             key={menuItem.value}
//                             variant={activeTab===menuItem.value?'secondary': 'ghost'}
//                             onClick={menuItem.value==='logout' ?
//                                 handleLogout:()=>setActiveTab(menuItem.value)
//                             }
//                         >
//                             <menuItem.icon className="mr-2 h-4 w-4 "/>
//                             {menuItem.label}
//                         </Button>))
//                     }

//                 </nav>

//             </div>

//         </aside>
//         <main className="flex-1 p-8 overflow-y-auto">
//             <div className="max-w-7xl mx-auto">
//                 <h1 className="text-3xl font-bold mb-8">
//                     Dashboard

//                 </h1>
//                 <Tabs value={activeTab} onValueChange={setActiveTab}>
//                         {/* Corrected: Wrap map in curly braces and add key prop */}
//                         {menuItems.map(menuItem => (
//                             <TabsContent key={menuItem.value} value={menuItem.value}>
//                                 {menuItem.component !== null ? menuItem.component : null}
//                             </TabsContent>
//                         ))}
//                     </Tabs>

//             </div>

//         </main>
        
//     </div>
     
// }

// export default InstructorDashboardPage;













import InstructorCourses from "@/components/instructor-view/courses";
import InstructorDashboard from "@/components/instructor-view/dashboard";
import { BarChart, Book, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent } from "@radix-ui/react-tabs";
import React,{ useContext, useEffect, useState, useCallback } from "react"; // Import useCallback
import { AuthContext } from "@/context/auth-context";
import { InstructorContext } from "@/context/instructor-context";
import { fetchInstructorCourseListService } from "@/services";


function InstructorDashboardPage() {
    const[activeTab,setActiveTab]=useState('dashboard');

    const {resetCredentials}=useContext(AuthContext);

    const{instructorCoursesList,setInstructorCoursesList} =useContext(InstructorContext);

    // Wrap fetchAllCourses in useCallback to make it stable
    const fetchAllCourses = useCallback(async () => {
        console.log("Fetching all courses..."); // Debugging log
        const response = await fetchInstructorCourseListService();
        console.log("Response from fetchInstructorCourseListService:", response);

        if(response?.success){
            // Only update state if the data is different to avoid unnecessary renders
            if (JSON.stringify(instructorCoursesList) !== JSON.stringify(response?.data)) {
                setInstructorCoursesList(response?.data);
            }
        } else {
            console.error("Failed to fetch instructor course list:", response);
            // Optionally handle error, e.g., show a message, set list to empty
            if (instructorCoursesList.length > 0) { // Only reset if not already empty
                setInstructorCoursesList([]);
            }
        }
    }, [setInstructorCoursesList, instructorCoursesList]); // Dependencies: setInstructorCoursesList is stable,
                                                       // instructorCoursesList is needed for the stringify comparison


    // THIS IS THE FIX: Add an empty dependency array []
    useEffect(()=>{
        console.log("useEffect in InstructorDashboardPage triggered."); // Debugging log
        fetchAllCourses();
    }, [fetchAllCourses]); // fetchAllCourses is now a stable dependency due to useCallback


    const menuItems=[
        {
            icon:BarChart,
            label: 'Dashboard',
            value: 'dashboard',
            component:<InstructorDashboard listOfCourses={instructorCoursesList}/>
        },
        {
            icon:Book,
            label:'Courses',
            value:'courses',
            component:<InstructorCourses listOfCourses={instructorCoursesList}/>
        },
        {
            icon:LogOut,
            label:'Logout',
            value:'logout',
            component:null
        },
    ];

    function handleLogout(){
        resetCredentials();
        sessionStorage.clear();
    }


    return  <div className="flex h-full min-h-screen bg-gray-100 ">
        <aside className="w-64 bg-white shadow-md hidden md:block">
            <div className="p-4">
                <h2 className="text-2xl font-bold mb-4">Instructor View</h2>
                <nav>
                    {
                        menuItems.map((menuItem)=>(
                        <Button
                            className="w-full justify-start mb-2"
                            key={menuItem.value}
                            variant={activeTab===menuItem.value?'secondary': 'ghost'}
                            onClick={menuItem.value==='logout' ?
                                handleLogout:()=>setActiveTab(menuItem.value)
                            }
                        >
                            <menuItem.icon className="mr-2 h-4 w-4 "/>
                            {menuItem.label}
                        </Button>))
                    }

                </nav>

            </div>

        </aside>
        <main className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold mb-8">
                    Dashboard

                </h1>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                                {/* Corrected: Wrap map in curly braces and add key prop */}
                                {menuItems.map(menuItem => (
                                    <TabsContent key={menuItem.value} value={menuItem.value}>
                                        {menuItem.component !== null ? menuItem.component : null}
                                    </TabsContent>
                                ))}
                            </Tabs>

            </div>

        </main>

    </div>

}

export default InstructorDashboardPage;