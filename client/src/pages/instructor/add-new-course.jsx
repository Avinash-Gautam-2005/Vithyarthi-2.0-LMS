// // import CourseCurriculum from "@/components/instructor-view/courses/add-new-course/course-curriculum";
// // import CourseLanding from "@/components/instructor-view/courses/add-new-course/course-landing";
// // import CourseSettings from "@/components/instructor-view/courses/add-new-course/course-settings";
// // import { Button } from "@/components/ui/button";
// // import { Card, CardContent } from "@/components/ui/card";
// // import { courseLandingInitialFormData, courseCurriculumInitialFormData} from "@/config";
// // import { AuthContext } from "@/context/auth-context";
// // import { InstructorContext } from "@/context/instructor-context";
// // import { addNewCourseService, fetchInstructorCourseDetailsService, updateCourseByIdService } from "@/services";
// // import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
// // import { useContext, useEffect } from "react";
// // import { useNavigate, useParams } from "react-router-dom";

// // function AddNewCoursePage() {

// // const {
// //     courseLandingFormData,
// //     courseCurriculumFormData,
// //     setCourseLandingFormData,
// //     setCourseCurriculumFormData,
// //     currentEditedCourseId,
// //     setCurrentEditedCourseId,
// //   } = useContext(InstructorContext);
     
// //     const {auth}=useContext(AuthContext);

// //     const navigate = useNavigate();

// //     const params  = useParams();
// //     console.log(params);


// //     function isEmpty(value){
// //         if(Array.isArray(value)){
// //             return value.length===0;
// //         }
// //         return value==="" || value===null || value===undefined;

// //     }

// //     function validateFormData(){

// //         // // added this 

// //         //  if (!Array.isArray(courseCurriculumFormData)) {
// //         //     console.error("validateFormData: courseCurriculumFormData is not an array:", courseCurriculumFormData);
// //         //     return false;
// //         // }
// //         // //end here 


// //         for(const key in courseLandingFormData){

// //             // also added this 

// //             // if (key === 'image' && isEmpty(courseLandingFormData[key])) {
// //             //     continue; // Allow image to be empty initially
// //             // }


// //             if(isEmpty(courseLandingFormData[key])){
// //                 return false;
// //             }
// //         }

// //         // also added this 
// //         // // Validate courseCurriculumFormData
// //         // if (courseCurriculumFormData.length === 0) {
// //         //     console.log("Validation failed: courseCurriculumFormData is empty.");
// //         //     return false;
// //         // }




// //         let hasFreePreview=false;
// //         for(const item of courseCurriculumFormData){
// //             if(isEmpty(item.title) || isEmpty(item.videoUrl) || isEmpty(item.public_id)){
// //                 return false;
// //             }
// //             if(item.freePreview){
// //                 hasFreePreview=true
// //             }

// //         }
// //         return hasFreePreview;
// //     }

// //     async function handleCreateCourse() {
// //         const courseFinalFormData={
// //             instructorId : auth?.user?._id ,
// //             instructorName : auth?.user?.userName,
// //             date :new Date(),
// //             ...courseLandingFormData,

// //             students : [
            
// //         ],
// //             curriculum : courseCurriculumFormData,
// //             isPublished : true,

// //         }

        
// //         // const response =
// //         //  currentEditedCourseId!== null ? await updateCourseByIdService(currentEditedCourseId,courseFinalFormData):
// //         //  await addNewCourseService(courseFinalFormData);


// //          const courseIdFromUrl = params?.courseId;

// //         const response =
// //             courseIdFromUrl !== undefined && courseIdFromUrl !== null // Check if we have an ID for update
// //                 ? await updateCourseByIdService(courseIdFromUrl, courseFinalFormData)
// //                 : await addNewCourseService(courseFinalFormData);
// //         // --- CRITICAL CHANGE END ---

// //         if(response?.success){
// //             setCourseLandingFormData(courseLandingInitialFormData);
// //             setCourseCurriculumFormData(courseCurriculumInitialFormData);
// //             setCurrentEditedCourseId(null);
// //             navigate(-1);

// //         }

// //         console.log(courseFinalFormData,'courseFinalFormData');

    
        
// //     }


// //     async function fetchCurrentCourseDetails() {
// //     const response = await fetchInstructorCourseDetailsService(
// //       currentEditedCourseId
// //     );
    

// //     if (response?.success) {
// //       const setCourseFormData = Object.keys(
// //         courseLandingInitialFormData
// //       ).reduce((acc, key) => {
// //         acc[key] = response?.data[key] || courseLandingInitialFormData[key];

// //         return acc;
// //       }, {});

// //       console.log(setCourseFormData,response?.data, "setCourseFormData");
// //       setCourseLandingFormData(setCourseFormData);
// //       setCourseCurriculumFormData(response?.data?.curriculum
// // );
// //     } 

// //     console.log(response, "response");
// //   }

// //   useEffect(() => {
// //     if (currentEditedCourseId !== null) fetchCurrentCourseDetails();
    
// //   }, [currentEditedCourseId]);

// //   useEffect(() => {
// //     if (params) setCurrentEditedCourseId(params?.courseId); 
// //   }, [params?.courseId]);


// // // In AddNewCoursePage.jsx, inside the useEffect that sets currentEditedCourseId:
// // // useEffect(() => {
// // //   if (params?.courseId) {
// // //     setCurrentEditedCourseId(params.courseId);
// // //   } else {
// // //     // If there's no courseId in params (e.g., /add-new-course),
// // //     // reset the form for a new course and clear the edited ID.
// // //     setCurrentEditedCourseId(null);
// // //     setCourseLandingFormData(courseLandingInitialFormData);
// // //     setCourseCurriculumFormData(courseLandingInitialFormData); // <-- POTENTIAL PROBLEM HERE TOO
// // //   }
// // // }, [params?.courseId]); // Add ALL setter functions and initial data as dependencies



// //     return (  
// //         <div className="container mx-auto p-4">
// //             <div className="flex justify-between">
// //                 <h1 className="text-3xl font-extrabold mb-5">Create a new Course</h1>
// //                 <Button 
// //                 disabled={!validateFormData()} 
// //                 className="text-sm tracking-wider font-bold px-8 rounded-[0.5rem]"
// //                 onClick={handleCreateCourse}
// //                 >
// //                     SUBMIT
// //                 </Button>
                
// //             </div>
// //             <Card>
// //                 <CardContent>
// //                     <div className="container mx-auto p-4">
// //                         <Tabs defaultValue="curriculum" className="space-y-4">
// //                             <TabsList >
// //                                 <TabsTrigger value="curriculum" className="mr-1 p-0.5 font-semibold bg-neutral-100 rounded-[0.5rem] ">Curriculum</TabsTrigger>
// //                                 <TabsTrigger value="course-landing-page" className="mr-1 p-0.5 font-semibold  bg-neutral-100 rounded-[0.5rem]">Course-Landing-Page</TabsTrigger>
// //                                 <TabsTrigger value="settings" className="mr-1 p-0.5 font-semibold  bg-neutral-100 rounded-[0.5rem]">Settings</TabsTrigger>
// //                             </TabsList>

// //                             <TabsContent value="curriculum">
// //                                 <CourseCurriculum/>

// //                             </TabsContent>
// //                             <TabsContent value="course-landing-page" >
// //                                 <CourseLanding/>

// //                             </TabsContent>
// //                             <TabsContent value="settings">
// //                                 <CourseSettings/>

// //                             </TabsContent>

// //                         </Tabs>
// //                     </div>
// //                 </CardContent>
// //             </Card>
            
// //         </div>
// //     );
// // }

// // export default AddNewCoursePage;













// import CourseCurriculum from "@/components/instructor-view/courses/add-new-course/course-curriculum";
// import CourseLanding from "@/components/instructor-view/courses/add-new-course/course-landing";
// import CourseSettings from "@/components/instructor-view/courses/add-new-course/course-settings";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { courseLandingInitialFormData, courseCurriculumInitialFormData } from "@/config";
// import { AuthContext } from "@/context/auth-context";
// import { InstructorContext } from "@/context/instructor-context";
// import { addNewCourseService, fetchInstructorCourseDetailsService, updateCourseByIdService } from "@/services";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
// import { useContext, useEffect, useCallback } from "react";
// import { useNavigate, useParams } from "react-router-dom";

// function AddNewCoursePage() {
//     const {
//         courseLandingFormData,
//         courseCurriculumFormData,
//         setCourseLandingFormData,
//         setCourseCurriculumFormData,
//         currentEditedCourseId,
//         setCurrentEditedCourseId,
//     } = useContext(InstructorContext);

//     const { auth } = useContext(AuthContext);
//     const navigate = useNavigate();
//     const params = useParams();
//     // Console log the params to see what the URL is providing
//     console.log("Component Render: Current URL Params:", params);

//     function isEmpty(value) {
//         if (Array.isArray(value)) {
//             return value.length === 0;
//         }
//         return value === "" || value === null || value === undefined;
//     }

//     function validateFormData() {
//         if (!Array.isArray(courseCurriculumFormData)) {
//             console.error("validateFormData: courseCurriculumFormData is not an array:", courseCurriculumFormData);
//             return false;
//         }

//         for (const key in courseLandingFormData) {
//             if (key === 'image' && isEmpty(courseLandingFormData[key])) {
//                 continue;
//             }
//             if (isEmpty(courseLandingFormData[key])) {
//                 console.log(`Validation failed: ${key} is empty in courseLandingFormData`);
//                 return false;
//             }
//         }

//         if (courseCurriculumFormData.length === 0) {
//             console.log("Validation failed: courseCurriculumFormData is empty.");
//             return false;
//         }

//         let hasFreePreview = false;
//         for (const item of courseCurriculumFormData) {
//             // Ensure title, videoUrl, and public_id are not empty for each lecture
//             if (isEmpty(item.title) || isEmpty(item.videoUrl) || isEmpty(item.public_id)) {
//                 console.log("Validation failed: A curriculum item has empty title, videoUrl, or public_id.");
//                 return false;
//             }
//             if (item.freePreview) {
//                 hasFreePreview = true;
//             }
//         }

//         // Assuming at least one free preview is required
//         if (!hasFreePreview) {
//             console.log("Validation failed: No curriculum item has freePreview checked.");
//         }
//         return hasFreePreview;
//     }

//     async function handleCreateCourse() {
//         const courseFinalFormData = {
//             instructorId: auth?.user?._id,
//             instructorName: auth?.user?.userName,
//             date: new Date(),
//             ...courseLandingFormData,
//             students: [],
//             curriculum: courseCurriculumFormData,
//             isPublished: true,
//         };

//         // Use params.courseId directly for update operations for robustness
//         const courseIdFromUrl = params?.courseId;

//         const response =
//             courseIdFromUrl !== undefined && courseIdFromUrl !== null
//                 ? await updateCourseByIdService(courseIdFromUrl, courseFinalFormData)
//                 : await addNewCourseService(courseFinalFormData);

//         if (response?.success) {
//             setCourseLandingFormData(courseLandingInitialFormData);
//             setCourseCurriculumFormData(courseCurriculumInitialFormData);
//             setCurrentEditedCourseId(null); // Reset context ID
//             navigate(-1); // Navigate back
//         } else {
//             console.error("Course submission failed:", response);
//             // Implement user feedback (e.g., a toast notification)
//         }

//         console.log(courseFinalFormData, 'courseFinalFormData');
//     }

//     // Memoize the data fetching function using useCallback
//     const fetchCurrentCourseDetails = useCallback(async () => {
//         // Guard clause: Only fetch if currentEditedCourseId is valid
//         if (currentEditedCourseId === null || currentEditedCourseId === undefined) {
//              console.log("fetchCurrentCourseDetails: Called without valid currentEditedCourseId. Returning.");
//              return;
//         }

//         console.log(`fetchCurrentCourseDetails: Attempting to fetch details for ID: ${currentEditedCourseId}`);
//         const response = await fetchInstructorCourseDetailsService(currentEditedCourseId);
//         console.log(`fetchInstructorCourseDetailsService response for ${currentEditedCourseId}:`, response);

//         if (response?.success) {
//             const fetchedCourseData = response.data;

//             // Merge fetched data with initial form data to ensure all keys are present
//             const mergedLandingFormData = Object.keys(courseLandingInitialFormData).reduce((acc, key) => {
//                 acc[key] = (fetchedCourseData && fetchedCourseData[key] !== undefined && fetchedCourseData[key] !== null)
//                     ? fetchedCourseData[key]
//                     : courseLandingInitialFormData[key];
//                 return acc;
//             }, {});
//             setCourseLandingFormData(mergedLandingFormData);

//             // Ensure curriculum is an array before setting
//             if (fetchedCourseData?.curriculum && Array.isArray(fetchedCourseData.curriculum)) {
//                 setCourseCurriculumFormData(fetchedCourseData.curriculum);
//             } else {
//                 setCourseCurriculumFormData(courseCurriculumInitialFormData); // Reset if invalid
//                 console.warn("Backend returned non-array curriculum or no curriculum, resetting to initial form data.");
//             }
//         } else {
//             console.error("Failed to fetch course details for ID:", currentEditedCourseId, response);
//             // On fetch failure, reset forms to initial state
//             setCourseLandingFormData(courseLandingInitialFormData);
//             setCourseCurriculumFormData(courseCurriculumInitialFormData);
//             // Optionally: notify user of the error
//         }
//     }, [
//         currentEditedCourseId,
//         setCourseLandingFormData,
//         setCourseCurriculumFormData,
//         courseLandingInitialFormData, // Should be a stable reference from config
//         courseCurriculumInitialFormData, // Should be a stable reference from config
//     ]);


//     // Effect 1: Manages currentEditedCourseId based on URL params and initial form state for new courses
//     useEffect(() => {
//         console.log("Effect 1: [params?.courseId] triggered. Current params.courseId:", params?.courseId);

//         if (params?.courseId) {
//             // If we are in 'edit' mode (ID in URL), set the context ID
//             setCurrentEditedCourseId(params.courseId);
//             // DO NOT reset form data here, as fetchCurrentCourseDetails will populate it
//         } else {
//             // If we are in 'create new course' mode (no ID in URL)
//             // Explicitly set context ID to null and reset forms to their initial state.
//             setCurrentEditedCourseId(null);

//             // Important: Use deep comparison or rely on React's shallow comparison
//             // of the stable initial data object references.
//             // If the current form state is already equal to initial, don't trigger a set.
//             // Using JSON.stringify for deep comparison is a pragmatic solution for objects/arrays.
//             if (JSON.stringify(courseLandingFormData) !== JSON.stringify(courseLandingInitialFormData)) {
//                 setCourseLandingFormData(courseLandingInitialFormData);
//             }
//             if (JSON.stringify(courseCurriculumFormData) !== JSON.stringify(courseCurriculumInitialFormData)) {
//                 setCourseCurriculumFormData(courseCurriculumInitialFormData);
//             }
//         }
//     }, [
//         params?.courseId,
//         setCurrentEditedCourseId,
//         setCourseLandingFormData,
//         setCourseCurriculumFormData,
//         courseLandingInitialFormData,
//         courseCurriculumInitialFormData,
//         // Include current form data in dependencies for the JSON.stringify comparison to be accurate
//         courseLandingFormData,
//         courseCurriculumFormData,
//     ]);


//     // Effect 2: Triggers fetching course details when currentEditedCourseId changes (and is not null)
//     useEffect(() => {
//         console.log("Effect 2: [currentEditedCourseId, fetchCurrentCourseDetails] triggered. currentEditedCourseId:", currentEditedCourseId);
//         if (currentEditedCourseId !== null) {
//             fetchCurrentCourseDetails(); // This calls the memoized function
//         }
//         // If currentEditedCourseId becomes null, Effect 1 handles the form reset, so no action needed here.
//     }, [currentEditedCourseId, fetchCurrentCourseDetails]); // fetchCurrentCourseDetails is stable due to useCallback


//     return (
//         <div className="container mx-auto p-4">
//             <div className="flex justify-between">
//                 <h1 className="text-3xl font-extrabold mb-5">
//                     {currentEditedCourseId ? "Edit Course" : "Create a New Course"}
//                 </h1>
//                 <Button
//                     disabled={!validateFormData()}
//                     className="text-sm tracking-wider font-bold px-8 rounded-[0.5rem]"
//                     onClick={handleCreateCourse}
//                 >
//                     SUBMIT
//                 </Button>
//             </div>
//             <Card>
//                 <CardContent>
//                     <div className="container mx-auto p-4">
//                         <Tabs defaultValue="course-landing-page" className="space-y-4">
//                             <TabsList>
//                                 <TabsTrigger value="course-landing-page" className="mr-1 p-0.5 font-semibold bg-neutral-100 rounded-[0.5rem]">Course-Landing-Page</TabsTrigger>
//                                 <TabsTrigger value="curriculum" className="mr-1 p-0.5 font-semibold bg-neutral-100 rounded-[0.5rem]">Curriculum</TabsTrigger>
//                                 <TabsTrigger value="settings" className="mr-1 p-0.5 font-semibold bg-neutral-100 rounded-[0.5rem]">Settings</TabsTrigger>
//                             </TabsList>

//                             <TabsContent value="course-landing-page" >
//                                 <CourseLanding />
//                             </TabsContent>
//                             <TabsContent value="curriculum">
//                                 <CourseCurriculum />
//                             </TabsContent>
//                             <TabsContent value="settings">
//                                 <CourseSettings />
//                             </TabsContent>
//                         </Tabs>
//                     </div>
//                 </CardContent>
//             </Card>
//         </div>
//     );
// }

// export default AddNewCoursePage;








// copied


import CourseCurriculum from "@/components/instructor-view/courses/add-new-course/course-curriculum";
import CourseLanding from "@/components/instructor-view/courses/add-new-course/course-landing";
import CourseSettings from "@/components/instructor-view/courses/add-new-course/course-settings";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  courseCurriculumInitialFormData,
  courseLandingInitialFormData,
} from "@/config";
import { AuthContext } from "@/context/auth-context";
import { InstructorContext } from "@/context/instructor-context";
import {
  addNewCourseService,
  fetchInstructorCourseDetailsService,
  updateCourseByIdService,
} from "@/services";
import { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function AddNewCoursePage() {
  const {
    courseLandingFormData,
    courseCurriculumFormData,
    setCourseLandingFormData,
    setCourseCurriculumFormData,
    currentEditedCourseId,
    setCurrentEditedCourseId,
  } = useContext(InstructorContext);

  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();
  const params = useParams();

  console.log(params);

  function isEmpty(value) {
    if (Array.isArray(value)) {
      return value.length === 0;
    }

    return value === "" || value === null || value === undefined;
  }

  function validateFormData() {
    for (const key in courseLandingFormData) {
      if (isEmpty(courseLandingFormData[key])) {
        return false;
      }
    }

    let hasFreePreview = false;

    for (const item of courseCurriculumFormData) {
      if (
        isEmpty(item.title) ||
        isEmpty(item.videoUrl) ||
        isEmpty(item.public_id)
      ) {
        return false;
      }

      if (item.freePreview) {
        hasFreePreview = true; //found at least one free preview
      }
    }

    return hasFreePreview;
  }

  async function handleCreateCourse() {
    const courseFinalFormData = {
      instructorId: auth?.user?._id,
      instructorName: auth?.user?.userName,
      date: new Date(),
      ...courseLandingFormData,
      students: [],
      curriculum: courseCurriculumFormData,
      isPublised: true,
    };

    const response =
      currentEditedCourseId !== null
        ? await updateCourseByIdService(
            currentEditedCourseId,
            courseFinalFormData
          )
        : await addNewCourseService(courseFinalFormData);

    if (response?.success) {
      setCourseLandingFormData(courseLandingInitialFormData);
      setCourseCurriculumFormData(courseCurriculumInitialFormData);
      navigate(-1);
      setCurrentEditedCourseId(null);
    }

    console.log(courseFinalFormData, "courseFinalFormData");
  }

  async function fetchCurrentCourseDetails() {
    const response = await fetchInstructorCourseDetailsService(
      currentEditedCourseId
    );

    if (response?.success) {
      const setCourseFormData = Object.keys(
        courseLandingInitialFormData
      ).reduce((acc, key) => {
        acc[key] = response?.data[key] || courseLandingInitialFormData[key];

        return acc;
      }, {});

      console.log(setCourseFormData, response?.data, "setCourseFormData");
      setCourseLandingFormData(setCourseFormData);
      setCourseCurriculumFormData(response?.data?.curriculum);
    }

    console.log(response, "response");
  }

  useEffect(() => {
    if (currentEditedCourseId !== null) fetchCurrentCourseDetails();
  }, [currentEditedCourseId]);

  useEffect(() => {
    if (params?.courseId) setCurrentEditedCourseId(params?.courseId);
  }, [params?.courseId]);

  console.log(params, currentEditedCourseId, "params");

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between">
        <h1 className="text-3xl font-extrabold mb-5">Create a new course</h1>
        <Button
          disabled={!validateFormData()}
          className="text-sm tracking-wider font-bold px-8"
          onClick={handleCreateCourse}
        >
          SUBMIT
        </Button>
      </div>
      <Card>
        <CardContent>
          <div className="container mx-auto p-4">
            <Tabs defaultValue="curriculum" className="space-y-4">
              <TabsList>
                <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                <TabsTrigger value="course-landing-page">
                  Course Landing Page
                </TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
              <TabsContent value="curriculum">
                <CourseCurriculum />
              </TabsContent>
              <TabsContent value="course-landing-page">
                <CourseLanding />
              </TabsContent>
              <TabsContent value="settings">
                <CourseSettings />
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default AddNewCoursePage;