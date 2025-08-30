// import MediaProgressbar from "@/components/media-progress-bar";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Switch } from "@/components/ui/switch";
// import VideoPlayer from "@/components/video-player";
// import { courseCurriculumInitialFormData } from "@/config";
// import { InstructorContext } from "@/context/instructor-context";
// import {  mediaDeleteService, mediaUploadService } from "@/services";
// import { useContext} from "react";
// // import { Upload } from "lucide-react";

// function CourseCurriculum() {
//     const {
//         courseCurriculumFormData,
//         setCourseCurriculumFormData,
//         mediaUploadProgress,
//         setMediaUploadProgress,
//         mediaUploadProgressPercentage, 
//         setMediaUploadProgressPercentage
//     }=useContext(InstructorContext);

//   // const bulkUploadInputRef = useRef(null);


//     function handleNewLecture(){
//         setCourseCurriculumFormData([
//             ...courseCurriculumFormData,
//             {
//                 ...courseCurriculumInitialFormData[0]

                
//             }
//         ])

//     }

//     function handleCourseTitleChange(event, currentIndex) {
//     let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
//     cpyCourseCurriculumFormData[currentIndex] = {
//       ...cpyCourseCurriculumFormData[currentIndex],
//       title: event.target.value,
//     };

//     setCourseCurriculumFormData(cpyCourseCurriculumFormData);
//   }

//     function handleFreePreviewChange(currentValue, currentIndex) {
//     let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
//     cpyCourseCurriculumFormData[currentIndex] = {
//       ...cpyCourseCurriculumFormData[currentIndex],
//       freePreview: currentValue,
//     };

//     setCourseCurriculumFormData(cpyCourseCurriculumFormData);
//   }

//     async function handleSingleLectureUpload(event,currentIndex){
//     console.log(event.target.value);
//     const selectedFile = event.target.files[0];
//     if(selectedFile){
//         const videoFormData=new FormData();
//         videoFormData.append("file",selectedFile);

//         try {
//         setMediaUploadProgress(true);
//         const response=await mediaUploadService(videoFormData, setMediaUploadProgressPercentage);
//         if(response.success){
//             let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
//             cpyCourseCurriculumFormData[currentIndex]={
//                 ...cpyCourseCurriculumFormData[currentIndex],
//                 videoUrl: response?.data?.url,
//                 public_id: response?.data?.public_id,

//             }
//             setCourseCurriculumFormData(cpyCourseCurriculumFormData);
//             setMediaUploadProgress(false);


//         }
        
//     } catch (error) {
//         console.log(error);
        
//     }
//     }
//     }


//      async function handleReplaceVideo(currentIndex) {
//     let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
//     const getCurrentVideoPublicId =
//       cpyCourseCurriculumFormData[currentIndex].public_id;

//     const deleteCurrentMediaResponse = await mediaDeleteService(
//       getCurrentVideoPublicId
//     );

//     if (deleteCurrentMediaResponse?.success) {
//       cpyCourseCurriculumFormData[currentIndex] = {
//         ...cpyCourseCurriculumFormData[currentIndex],
//         videoUrl: "",
//         public_id: "",
//       };

//       setCourseCurriculumFormData(cpyCourseCurriculumFormData);
//     }
//   }




//     function isCourseCurriculumFormDataValid(){
//     //     // --- ADD THIS CHECK ---
//     // if (!Array.isArray(courseCurriculumFormData)) {
//     //     console.error("isCourseCurriculumFormDataValid: courseCurriculumFormData is not an array:", courseCurriculumFormData);
//     //     return false; // If it's not an array, it's not valid, and we prevent the .every() call.
//     // }
//     // // --- END ADDITION ---
//         return courseCurriculumFormData.every(item=>{
//             return  item && typeof item === 'object' && item.title.trim() !== '' && item.videoUrl.trim() !== '';
//         });
//     }




//   //   function handleOpenBulkUploadDialog() {
//   //   bulkUploadInputRef.current?.click();
//   // }

//   //   function areAllCourseCurriculumFormDataObjectsEmpty(arr) {
//   //   return arr.every((obj) => {
//   //     return Object.entries(obj).every(([key, value]) => {
//   //       if (typeof value === "boolean") {
//   //         return true;
//   //       }
//   //       return value === "";
//   //     });
//   //   });
//   // }



//   //   async function handleMediaBulkUpload(event) {
//   //   const selectedFiles = Array.from(event.target.files);
//   //   const bulkFormData = new FormData();

//   //   selectedFiles.forEach((fileItem) => bulkFormData.append("files", fileItem));

//   //   try {
//   //     setMediaUploadProgress(true);
//   //     const response = await mediaBulkUploadService(
//   //       bulkFormData,
//   //       setMediaUploadProgressPercentage
//   //     );

//   //     console.log(response, "bulk");
//   //     if (response?.success) {
//   //       let cpyCourseCurriculumFormdata =
//   //         areAllCourseCurriculumFormDataObjectsEmpty(courseCurriculumFormData)
//   //           ? []
//   //           : [...courseCurriculumFormData];

//   //       cpyCourseCurriculumFormdata = [
//   //         ...cpyCourseCurriculumFormdata,
//   //         ...response?.data.map((item, index) => ({
//   //           videoUrl: item?.url,
//   //           public_id: item?.public_id,
//   //           title: `Lecture ${
//   //             cpyCourseCurriculumFormdata.length + (index + 1)
//   //           }`,
//   //           freePreview: false,
//   //         })),
//   //       ];
//   //       setCourseCurriculumFormData(cpyCourseCurriculumFormdata);
//   //       setMediaUploadProgress(false);
//   //     }
//   //   } catch (e) {
//   //     console.log(e);
//   //   } 
//   // }

   





//     // console.log(courseCurriculumFormData);
//     return ( 
//         <Card>
//             <CardHeader className="flex flex-row justify-between">
//                 <CardTitle>Create Course Curriculum</CardTitle>
//                 {/* <div>
//           <Input
//             type="file"
//             ref={bulkUploadInputRef}
//             accept="video/*"
//             multiple
//             className="hidden"
//             id="bulk-media-upload"
//             onChange={handleMediaBulkUpload}
//           />
//           <Button
//             as="label"
//             htmlFor="bulk-media-upload"
//             variant="outline"
//             className="cursor-pointer rounded-[0.3rem]"
//             onClick={handleOpenBulkUploadDialog}
//           >
//             <Upload className="w-4 h-5 mr-2" />
//             Bulk Upload
//           </Button>
//         </div> */}

//             </CardHeader>
//             <CardContent>
//                 <Button disabled={!isCourseCurriculumFormDataValid() || mediaUploadProgress}  onClick={handleNewLecture} className="rounded-[0.3rem]">Add Lecture</Button>
//                 {
//                     mediaUploadProgress ? 
//                     <MediaProgressbar
//                     isMediaUploading={mediaUploadProgress}
//                     progress={mediaUploadProgressPercentage}
                    
//                     /> : null
//                 }
//                 <div className="mt-4 space-y-4">
//                     {
//                         courseCurriculumFormData.map((curriculumItem, index)=>(
//                             <div className="border p-5 rounded-[0.4rem] border-gray-200">
//                                 <div className="flex gap-5 items-center">
//                                     <h3 className="font-semibold">Lecture {index+1}</h3>
//                                     <Input
//                                     name={`title-${index+1}`}
//                                     placeholder="Enter Lecture title"
//                                     className="max-w-96 border-gray-200 rounded-[0.3rem]"
//                                     onChange={(event)=>handleCourseTitleChange(event, index)}
//                                     value={courseCurriculumFormData[index]?.title}
                                    
//                                     />
//                                     <div className="flex items-center space-x-2">
//                                         <Switch
//                                         onCheckedChange={(value)=>handleFreePreviewChange(value,index)}
//                                         checked={courseCurriculumFormData[index]?.freePreview}
//                                         id={`freePreview-${index+1}`}
//                                         />
//                                         <Label htmlFor = {`freePreview-${index+1}`}>Free Preview</Label>
//                                     </div>

//                                 </div>
//                                 <div className="mt-6">
//                                     {
//                                         courseCurriculumFormData[index]?.videoUrl ? (
//                                         <div className="flex gap-3 ">
//                                             <VideoPlayer 
//                                             url={courseCurriculumFormData[index]?.videoUrl} 
//                                             width="450px"
//                                             height="200px"
//                                             // controls={true}
//                                             />
//                                             <Button onClick={() => handleReplaceVideo(index)}  className="rounded-[0.3rem]">Replace Video</Button>
//                                             <Button className="bg-red-900 rounded-[0.3rem]">Delete Lecture</Button>
//                                         </div>) : (
//                                             <Input
//                                                 type="file"
//                                                 accept="video/*"
//                                                 onChange={(event)=> handleSingleLectureUpload(event,index)}
//                                                 className="mb-4 border-gray-200 rounded-[0.3rem]"
//                                             />
//                                         )
//                                     } 
//                                 </div>
//                             </div>
//                         ))
//                     }

//                 </div>
//             </CardContent>
//         </Card>
//      );
// }

// export default CourseCurriculum;







// // // components/instructor-view/courses/add-new-course/course-curriculum.jsx

// // import MediaProgressbar from "@/components/media-progress-bar";
// // import { Button } from "@/components/ui/button";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import { Switch } from "@/components/ui/switch";
// // import VideoPlayer from "@/components/video-player";
// // import { courseCurriculumInitialFormData } from "@/config";
// // import { InstructorContext } from "@/context/instructor-context";
// // import { mediaDeleteService, mediaUploadService } from "@/services";
// // import { useContext } from "react";
// // import { Upload, Trash } from "lucide-react"; // Import Trash icon for delete

// // function CourseCurriculum() {
// //     const {
// //         courseCurriculumFormData,
// //         setCourseCurriculumFormData,
// //         // Removed: mediaUploadProgress, setMediaUploadProgress, mediaUploadProgressPercentage, setMediaUploadProgressPercentage
// //     } = useContext(InstructorContext);

// //     // Helper to get a clean initial lecture object without relying on [0] always being present
// //     const getCleanLectureInitialData = () => ({
// //         title: "",
// //         videoUrl: "",
// //         freePreview: false,
// //         public_id: "",
// //         isUploading: false,
// //         uploadProgress: 0,
// //     });


// //     function handleNewLecture() {
// //         setCourseCurriculumFormData((prev) => [
// //             ...prev,
// //             getCleanLectureInitialData(), // Use the helper to add a fresh, clean lecture
// //         ]);
// //     }

// //     function handleCourseTitleChange(event, currentIndex) {
// //         setCourseCurriculumFormData((prevData) =>
// //             prevData.map((item, idx) =>
// //                 idx === currentIndex
// //                     ? { ...item, title: event.target.value }
// //                     : item
// //             )
// //         );
// //     }

// //     function handleFreePreviewChange(currentValue, currentIndex) {
// //         setCourseCurriculumFormData((prevData) =>
// //             prevData.map((item, idx) =>
// //                 idx === currentIndex
// //                     ? { ...item, freePreview: currentValue }
// //                     : item
// //             )
// //         );
// //     }

// //     async function handleSingleLectureUpload(event, currentIndex) {
// //         const selectedFile = event.target.files[0];
// //         if (!selectedFile) return;

// //         // Reset the file input value to allow re-uploading the same file if needed
// //         event.target.value = ''; 

// //         const videoFormData = new FormData();
// //         videoFormData.append("file", selectedFile);

// //         try {
// //             // Step 1: Set isUploading and progress for THIS specific lecture item BEFORE upload
// //             setCourseCurriculumFormData((prevData) =>
// //                 prevData.map((item, idx) =>
// //                     idx === currentIndex
// //                         ? { ...item, isUploading: true, uploadProgress: 0 }
// //                         : item
// //                 )
// //             );

// //             // Step 2: Call the upload service
// //             const response = await mediaUploadService(videoFormData, (percentage) => {
// //                 // Step 3: Update progress for THIS specific lecture item during upload
// //                 setCourseCurriculumFormData((prevData) =>
// //                     prevData.map((item, idx) =>
// //                         idx === currentIndex
// //                             ? { ...item, uploadProgress: percentage }
// //                             : item
// //                     )
// //                 );
// //             });

// //             if (response.success) {
// //                 // Step 4: Update videoUrl and public_id, and turn off isUploading on success
// //                 setCourseCurriculumFormData((prevData) =>
// //                     prevData.map((item, idx) =>
// //                         idx === currentIndex
// //                             ? {
// //                                   ...item,
// //                                   videoUrl: response?.data?.url,
// //                                   public_id: response?.data?.public_id,
// //                                   isUploading: false, // Turn off uploading
// //                                   uploadProgress: 100, // Finalize progress
// //                               }
// //                             : item
// //                     )
// //                 );
// //             } else {
// //                 console.error("Video upload failed for lecture", currentIndex, response);
// //                 // Step 4.1: Handle failure - reset flags for THIS lecture
// //                 setCourseCurriculumFormData((prevData) =>
// //                     prevData.map((item, idx) =>
// //                         idx === currentIndex
// //                             ? { ...item, isUploading: false, uploadProgress: 0 } // Reset flags
// //                             : item
// //                     )
// //                 );
// //                 // Optionally: show a user-friendly error (e.g., toast)
// //             }
// //         } catch (error) {
// //             console.error("Error during video upload for lecture", currentIndex, error);
// //             // Step 4.2: Handle unexpected errors - reset flags for THIS lecture
// //             setCourseCurriculumFormData((prevData) =>
// //                 prevData.map((item, idx) =>
// //                     idx === currentIndex
// //                         ? { ...item, isUploading: false, uploadProgress: 0 } // Reset flags
// //                         : item
// //                 )
// //             );
// //             // Optionally: show a user-friendly error (e.g., toast)
// //         }
// //     }

// //     async function handleReplaceVideo(currentIndex) {
// //         const publicIdToDelete = courseCurriculumFormData[currentIndex].public_id;

// //         // Temporarily clear video URL and public_id to show file input,
// //         // but keep isUploading false for now until a new file is chosen.
// //         setCourseCurriculumFormData(prevData =>
// //             prevData.map((item, idx) =>
// //                 idx === currentIndex
// //                     ? { ...item, videoUrl: "", public_id: "", isUploading: false, uploadProgress: 0 }
// //                     : item
// //             )
// //         );

// //         if (publicIdToDelete) { // Only attempt delete if there was a public_id
// //             try {
// //                 const deleteCurrentMediaResponse = await mediaDeleteService(publicIdToDelete);
// //                 if (!deleteCurrentMediaResponse?.success) {
// //                     console.error("Failed to delete old video:", deleteCurrentMediaResponse);
// //                     // Optionally: inform user that old video couldn't be deleted
// //                 }
// //             } catch (error) {
// //                 console.error("Error during old video deletion:", error);
// //             }
// //         }
// //     }

// //     function handleDeleteLecture(currentIndex) {
// //         // Optional: Implement a confirmation dialog before deleting
// //         const confirmDelete = window.confirm("Are you sure you want to delete this lecture?");
// //         if (!confirmDelete) return;

// //         const lectureToDelete = courseCurriculumFormData[currentIndex];

// //         // Filter out the deleted lecture
// //         setCourseCurriculumFormData((prevData) =>
// //             prevData.filter((_, idx) => idx !== currentIndex)
// //         );

// //         // If the lecture had a video, also delete it from storage
// //         if (lectureToDelete.public_id) {
// //             mediaDeleteService(lectureToDelete.public_id).then(response => {
// //                 if (!response?.success) {
// //                     console.error("Failed to delete video from storage for lecture:", response);
// //                 }
// //             }).catch(error => {
// //                 console.error("Error deleting video from storage:", error);
// //             });
// //         }
// //     }


// //     function isCourseCurriculumFormDataValid() {
// //         if (!Array.isArray(courseCurriculumFormData) || courseCurriculumFormData.length === 0) {
// //             return false; // Must be an array and not empty
// //         }

// //         // Check if any lecture item is currently uploading
// //         const anyUploading = courseCurriculumFormData.some(item => item.isUploading);
// //         if (anyUploading) {
// //             return false; // Disable submit if any lecture is still uploading
// //         }

// //         // Validate each item after all uploads are done
// //         const allItemsValid = courseCurriculumFormData.every((item) => {
// //             return (
// //                 item &&
// //                 typeof item === 'object' &&
// //                 item.title?.trim() !== '' && // Use optional chaining for safety
// //                 item.videoUrl?.trim() !== '' &&
// //                 item.public_id?.trim() !== ''
// //             );
// //         });

// //         // Also check if at least one lecture has 'freePreview' checked
// //         const hasFreePreview = courseCurriculumFormData.some(item => item.freePreview);

// //         return allItemsValid && hasFreePreview;
// //     }


// //     return (
// //         <Card>
// //             <CardHeader>
// //                 <CardTitle>Create Course Curriculum</CardTitle>
// //             </CardHeader>
// //             <CardContent>
// //                 <Button
// //                     onClick={handleNewLecture}
// //                     // Disable if any lecture is currently uploading
// //                     disabled={courseCurriculumFormData.some(item => item.isUploading)}
// //                     className="rounded-[0.3rem]"
// //                 >
// //                     Add Lecture
// //                 </Button>

// //                 <div className="mt-4 space-y-4">
// //                     {courseCurriculumFormData.map((curriculumItem, index) => (
// //                         // Always provide a unique key for list items
// //                         <div key={index} className="border p-5 rounded-[0.4rem] border-gray-200">
// //                             <div className="flex justify-between items-center mb-4">
// //                                 <div className="flex gap-5 items-center">
// //                                     <h3 className="font-semibold">Lecture {index + 1}</h3>
// //                                     <Input
// //                                         name={`title-${index + 1}`}
// //                                         placeholder="Enter Lecture title"
// //                                         className="max-w-96 border-gray-200 rounded-[0.3rem]"
// //                                         onChange={(event) => handleCourseTitleChange(event, index)}
// //                                         value={curriculumItem?.title || ''} // Default to empty string if undefined
// //                                     />
// //                                     <div className="flex items-center space-x-2">
// //                                         <Switch
// //                                             onCheckedChange={(value) => handleFreePreviewChange(value, index)}
// //                                             checked={curriculumItem?.freePreview || false} // Default to false if undefined
// //                                             id={`freePreview-${index + 1}`}
// //                                         />
// //                                         <Label htmlFor={`freePreview-${index + 1}`}>Free Preview</Label>
// //                                     </div>
// //                                 </div>
// //                                 {/* Delete Button for each lecture */}
// //                                 {courseCurriculumFormData.length > 1 && ( // Only show if more than one lecture
// //                                     <Button
// //                                         variant="ghost"
// //                                         size="icon"
// //                                         onClick={() => handleDeleteLecture(index)}
// //                                         className="text-red-500 hover:text-red-700"
// //                                     >
// //                                         <Trash className="h-5 w-5" />
// //                                     </Button>
// //                                 )}
// //                             </div>

// //                             <div>
// //                                 {curriculumItem?.videoUrl ? (
// //                                     <div className="flex flex-col gap-3">
// //                                         <VideoPlayer
// //                                             url={curriculumItem?.videoUrl}
// //                                             width="100%" // Adjust width for responsiveness
// //                                             height="250px" // Adjust height as needed
// //                                         />
// //                                         <Button onClick={() => handleReplaceVideo(index)} className="rounded-[0.3rem]">Replace Video</Button>
// //                                     </div>
// //                                 ) : (
// //                                     <>
// //                                         {/* Render progress bar if uploading for THIS lecture */}
// //                                         {curriculumItem.isUploading ? (
// //                                             <MediaProgressbar
// //                                                 isMediaUploading={curriculumItem.isUploading}
// //                                                 progress={curriculumItem.uploadProgress}
// //                                             />
// //                                         ) : (
// //                                             // Render file input if no video and not uploading
// //                                             <Input
// //                                                 type="file"
// //                                                 accept="video/*"
// //                                                 onChange={(event) => handleSingleLectureUpload(event, index)}
// //                                                 className="mb-4 border-gray-200 rounded-[0.3rem]"
// //                                             />
// //                                         )}
// //                                     </>
// //                                 )}
// //                             </div>
// //                         </div>
// //                     ))}
// //                 </div>
// //             </CardContent>
// //         </Card>
// //     );
// // }

// // export default CourseCurriculum;











// COPIED 

import MediaProgressbar from "@/components/media-progress-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import VideoPlayer from "@/components/video-player";
import { courseCurriculumInitialFormData } from "@/config";
import { InstructorContext } from "@/context/instructor-context";
import {
  mediaBulkUploadService,
  mediaDeleteService,
  mediaUploadService,
} from "@/services";
import { Upload } from "lucide-react";
import { useContext, useRef } from "react";

function CourseCurriculum() {
  const {
    courseCurriculumFormData,
    setCourseCurriculumFormData,
    mediaUploadProgress,
    setMediaUploadProgress,
    mediaUploadProgressPercentage,
    setMediaUploadProgressPercentage,
  } = useContext(InstructorContext);

  const bulkUploadInputRef = useRef(null);

  function handleNewLecture() {
    setCourseCurriculumFormData([
      ...courseCurriculumFormData,
      {
        ...courseCurriculumInitialFormData[0],
      },
    ]);
  }

  function handleCourseTitleChange(event, currentIndex) {
    let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
    cpyCourseCurriculumFormData[currentIndex] = {
      ...cpyCourseCurriculumFormData[currentIndex],
      title: event.target.value,
    };

    setCourseCurriculumFormData(cpyCourseCurriculumFormData);
  }

  function handleFreePreviewChange(currentValue, currentIndex) {
    let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
    cpyCourseCurriculumFormData[currentIndex] = {
      ...cpyCourseCurriculumFormData[currentIndex],
      freePreview: currentValue,
    };

    setCourseCurriculumFormData(cpyCourseCurriculumFormData);
  }

  async function handleSingleLectureUpload(event, currentIndex) {
    const selectedFile = event.target.files[0];

    if (selectedFile) {
      const videoFormData = new FormData();
      videoFormData.append("file", selectedFile);

      try {
        setMediaUploadProgress(true);
        const response = await mediaUploadService(
          videoFormData,
          setMediaUploadProgressPercentage
        );
        if (response.success) {
          let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
          cpyCourseCurriculumFormData[currentIndex] = {
            ...cpyCourseCurriculumFormData[currentIndex],
            videoUrl: response?.data?.url,
            public_id: response?.data?.public_id,
          };
          setCourseCurriculumFormData(cpyCourseCurriculumFormData);
          setMediaUploadProgress(false);
        }
      } catch (error) {
        console.log(error);
      }
    }
  }

  async function handleReplaceVideo(currentIndex) {
    let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
    const getCurrentVideoPublicId =
      cpyCourseCurriculumFormData[currentIndex].public_id;

    const deleteCurrentMediaResponse = await mediaDeleteService(
      getCurrentVideoPublicId
    );

    if (deleteCurrentMediaResponse?.success) {
      cpyCourseCurriculumFormData[currentIndex] = {
        ...cpyCourseCurriculumFormData[currentIndex],
        videoUrl: "",
        public_id: "",
      };

      setCourseCurriculumFormData(cpyCourseCurriculumFormData);
    }
  }

  function isCourseCurriculumFormDataValid() {
    return courseCurriculumFormData.every((item) => {
      return (
        item &&
        typeof item === "object" &&
        item.title.trim() !== "" &&
        item.videoUrl.trim() !== ""
      );
    });
  }

  function handleOpenBulkUploadDialog() {
    bulkUploadInputRef.current?.click();
  }

  function areAllCourseCurriculumFormDataObjectsEmpty(arr) {
    return arr.every((obj) => {
      return Object.entries(obj).every(([key, value]) => {
        if (typeof value === "boolean") {
          return true;
        }
        return value === "";
      });
    });
  }

  async function handleMediaBulkUpload(event) {
    const selectedFiles = Array.from(event.target.files);
    const bulkFormData = new FormData();

    selectedFiles.forEach((fileItem) => bulkFormData.append("files", fileItem));

    try {
      setMediaUploadProgress(true);
      const response = await mediaBulkUploadService(
        bulkFormData,
        setMediaUploadProgressPercentage
      );

      console.log(response, "bulk");
      if (response?.success) {
        let cpyCourseCurriculumFormdata =
          areAllCourseCurriculumFormDataObjectsEmpty(courseCurriculumFormData)
            ? []
            : [...courseCurriculumFormData];

        cpyCourseCurriculumFormdata = [
          ...cpyCourseCurriculumFormdata,
          ...response?.data.map((item, index) => ({
            videoUrl: item?.url,
            public_id: item?.public_id,
            title: `Lecture ${
              cpyCourseCurriculumFormdata.length + (index + 1)
            }`,
            freePreview: false,
          })),
        ];
        setCourseCurriculumFormData(cpyCourseCurriculumFormdata);
        setMediaUploadProgress(false);
      }
    } catch (e) {
      console.log(e);
    }
  }

  async function handleDeleteLecture(currentIndex) {
    let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
    const getCurrentSelectedVideoPublicId =
      cpyCourseCurriculumFormData[currentIndex].public_id;

    const response = await mediaDeleteService(getCurrentSelectedVideoPublicId);

    if (response?.success) {
      cpyCourseCurriculumFormData = cpyCourseCurriculumFormData.filter(
        (_, index) => index !== currentIndex
      );

      setCourseCurriculumFormData(cpyCourseCurriculumFormData);
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row justify-between">
        <CardTitle>Create Course Curriculum</CardTitle>
        <div>
          <Input
            type="file"
            ref={bulkUploadInputRef}
            accept="video/*"
            multiple
            className="hidden"
            id="bulk-media-upload"
            onChange={handleMediaBulkUpload}
          />
          <Button
            as="label"
            htmlFor="bulk-media-upload"
            variant="outline"
            className="cursor-pointer"
            onClick={handleOpenBulkUploadDialog}
          >
            <Upload className="w-4 h-5 mr-2" />
            Bulk Upload
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Button
          disabled={!isCourseCurriculumFormDataValid() || mediaUploadProgress}
          onClick={handleNewLecture}
        >
          Add Lecture
        </Button>
        {mediaUploadProgress ? (
          <MediaProgressbar
            isMediaUploading={mediaUploadProgress}
            progress={mediaUploadProgressPercentage}
          />
        ) : null}
        <div className="mt-4 space-y-4">
          {courseCurriculumFormData.map((curriculumItem, index) => (
            <div className="border p-5 rounded-md">
              <div className="flex gap-5 items-center">
                <h3 className="font-semibold">Lecture {index + 1}</h3>
                <Input
                  name={`title-${index + 1}`}
                  placeholder="Enter lecture title"
                  className="max-w-96"
                  onChange={(event) => handleCourseTitleChange(event, index)}
                  value={courseCurriculumFormData[index]?.title}
                />
                <div className="flex items-center space-x-2">
                  <Switch
                    onCheckedChange={(value) =>
                      handleFreePreviewChange(value, index)
                    }
                    checked={courseCurriculumFormData[index]?.freePreview}
                    id={`freePreview-${index + 1}`}
                  />
                  <Label htmlFor={`freePreview-${index + 1}`}>
                    Free Preview
                  </Label>
                </div>
              </div>
              <div className="mt-6">
                {courseCurriculumFormData[index]?.videoUrl ? (
                  <div className="flex gap-3">
                    <VideoPlayer
                      url={courseCurriculumFormData[index]?.videoUrl}
                      width="450px"
                      height="200px"
                    />
                    <Button onClick={() => handleReplaceVideo(index)}>
                      Replace Video
                    </Button>
                    <Button
                      onClick={() => handleDeleteLecture(index)}
                      className="bg-red-900"
                    >
                      Delete Lecture
                    </Button>
                  </div>
                ) : (
                  <Input
                    type="file"
                    accept="video/*"
                    onChange={(event) =>
                      handleSingleLectureUpload(event, index)
                    }
                    className="mb-4"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default CourseCurriculum;