import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Skeleton } from "@/components/ui/skeleton";
import VideoPlayer from "@/components/video-player";
import { AuthContext } from "@/context/auth-context";
import { StudentContext } from "@/context/student-context";
import { fetchStudentViewCourseDetailsListService, createPaymentService } from "@/services";
import { CheckCheck, Globe, Lock,  PlayCircleIcon } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import {useLocation, useNavigate, useParams } from "react-router-dom";



function StudentViewCourseDetailsPage() {

    const{
        studentViewCourseDetails,
        setStudentViewCourseDetails,
        currentCourseDetailsId,
        setCurrentCourseDetailsId,loadingState,
        setLoadingState
     } = useContext(StudentContext);

     const {auth} = useContext(AuthContext);


    const {id}=useParams();

    const location = useLocation();

    const[displayCurrentVideoFreePreview,setDisplayCurrentVideoFreePreview]=useState(null);
    const[showFreePreviewDialog,setShowFreePreviewDialog]=useState(false);
    const[approvalUrl,setApprovalUrl] = useState('');
    const navigate=useNavigate();

    async function fetchStudentViewCourseDetails() {
        const response= await fetchStudentViewCourseDetailsListService(currentCourseDetailsId);
        
        if(response?.success){
            setStudentViewCourseDetails(response?.data);

            setLoadingState(false);

        }
        else{
            setStudentViewCourseDetails(null);

            setLoadingState(false);

        }
    }

    function handleSetFreePreview(getCurrentVideoInfo){
        console.log(getCurrentVideoInfo);
        setDisplayCurrentVideoFreePreview(getCurrentVideoInfo?.videoUrl);

    }

    async function handleCreatePayment() {
        const paymentPayload = {
            userId: auth?.user?._id,
            userName: auth?.user?.userName,
            userEmail: auth?.user?.userEmail,
            orderStatus: "pending",
            paymentMethod: "paypal",
            paymentStatus: "initiated",
            orderDate: new Date(),
            paymentId: "",
            payerId: "",
            instructorId: studentViewCourseDetails?.instructorId,
            instructorName: studentViewCourseDetails?.instructorName,
            courseImage: studentViewCourseDetails?.image,
            courseTitle: studentViewCourseDetails?.title,
            courseId: studentViewCourseDetails?._id,
            coursePricing: studentViewCourseDetails?.pricing,
        };

        try {
            const response = await createPaymentService(paymentPayload);
            if (response?.success && response?.data?.approveUrl) {
                sessionStorage.setItem("currentOrderId", JSON.stringify(response?.data?.orderId));
                setApprovalUrl(response?.data?.approveUrl);
            }
        } catch (e) {
            console.error("Create payment failed:", e);
        }
    }





    useEffect(()=>{
        if(displayCurrentVideoFreePreview !== null) setShowFreePreviewDialog(true);

    },[displayCurrentVideoFreePreview])

    useEffect(()=>{
        console.log("currentCourseDetailsId", currentCourseDetailsId);
        if(currentCourseDetailsId!==null) fetchStudentViewCourseDetails();

    },[currentCourseDetailsId])

    useEffect(()=>{
        if(id)setCurrentCourseDetailsId(id);
    },[id])

    useEffect(()=>{
        if(!location.pathname.includes('/course/details')){
            setStudentViewCourseDetails(null),setCurrentCourseDetailsId(null),setCoursePurchaseId(null);
        }


    },[location.pathname])

//     useEffect(() => {
//   if (approvalUrl) {
//     window.location.href = approvalUrl;
//   }
// }, [approvalUrl]);



    if(loadingState) return <Skeleton />;


   




    if(approvalUrl !== ''){
        window.location.href = approvalUrl;
    }


    const getIndexOfFreePreviewUrl = studentViewCourseDetails !== null ?
    studentViewCourseDetails?.curriculum?.findIndex(item=>item.freePreview) :-1





    return ( 
       <div className="container mx-auto p-4">
        <div className="bg-gray-900 text-white p-8 rounded-[0.3rem]">
            <h1 className="text-3xl font-bold mb-4">{studentViewCourseDetails?.title}</h1>
            <p className="text-xl mb-4">{studentViewCourseDetails?.subtitle}</p>
            <div className="flex items-center space-x-4  mt-4 text-sm">
                <span>Create By: {studentViewCourseDetails?.instructorName}</span>
                <span>Created On: {studentViewCourseDetails?.date.split('T')[0]}</span>
                <span className="flex items-center">
                    <Globe className="mr-1 h-4 w-4"/>
                    {studentViewCourseDetails?.primaryLanguage}
                </span>
                <span>Students: {studentViewCourseDetails?.students.length}{studentViewCourseDetails?.students.length<=1 ? 'student' : 'students'}</span>


            </div>
        </div>

        <div className="flex flex-col md:flex-row mt-8 gap-8">
            <main className="flex-grow">
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle>What you'll Learn</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {
                                studentViewCourseDetails?.objectives.split(',').map((objective,index)=>
                                
                                <li key={index}  className="flex items-start">
                                    <CheckCheck className="mr-2 h-5 w-5 text-green-500 flex-shrink-0"/>
                                    <span>{objective}</span>
                                </li>)
                            }
                        </ul>
                    </CardContent>

                </Card>
                <Card className="mb-8">
            <CardHeader>
              <CardTitle>Course Description</CardTitle>
            </CardHeader>
            <CardContent>{studentViewCourseDetails?.description}</CardContent>
          </Card>
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle>Course Curriculum</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {
                            studentViewCourseDetails?.curriculum?.map((curriculumItem)=>(
                                <li className={`${curriculumItem?.freePreview ? 'cursor-pointer' : 'cursor-not-allowed'} flex items-center mb-4`} onClick={curriculumItem?.freePreview ? ()=>handleSetFreePreview(curriculumItem):null}>
                                    {
                                        curriculumItem?.freePreview ?
                                        <PlayCircleIcon className="mr-2 h-4 w-4"/> : <Lock className="mr-2 h-4 w-4"/>
                                    }
                                    <span>{curriculumItem?.title}</span>
                                </li>
                            ))
                        }
                    </CardContent>


                </Card>
            </main>
            <aside className="w-full md:w-[500px]">
                <Card className="sticky top-4 ">
                    <CardContent className="p-6">
                        <div className="aspect-video mb-4 rounded-lg flex items-center justify-center ">
                             <VideoPlayer
                             url={
                                getIndexOfFreePreviewUrl !== -1 ?
                                studentViewCourseDetails?.curriculum[getIndexOfFreePreviewUrl]?.videoUrl :''
                             } 
                             width="450px"
                             height="200px"
                             
                             
                             />
                        </div>

                        <div className="mb-4">
                            <span className="text-3xl font-bold">${studentViewCourseDetails?.pricing}</span>

                        </div>
                        <Button onClick={handleCreatePayment} className="w-full rounded-[0.3rem]">
                            Buy Now
                        </Button>

                    </CardContent>

                </Card>
            </aside>
        </div>



         <Dialog
        open={showFreePreviewDialog}
        onOpenChange={() => {
          setShowFreePreviewDialog(false);
          setDisplayCurrentVideoFreePreview(null);
        }}
      >
        <DialogContent className="w-[800px] bg-gray-200 rounded-[0.3rem] shadow-lg border-gray-50">
          <DialogHeader>
            <DialogTitle>Course Preview</DialogTitle>
          </DialogHeader>
          <div className="aspect-video rounded-lg flex items-center justify-center">
            <VideoPlayer
              url={displayCurrentVideoFreePreview}
              width="450px"
              height="200px"
            />
          </div>
          <div className="flex flex-col gap-2">
            {studentViewCourseDetails?.curriculum
              ?.filter((item) => item.freePreview)
              .map((filteredItem) => (
                <p
                  onClick={() => handleSetFreePreview(filteredItem)}
                  className="cursor-pointer text-[16px] font-medium"
                >
                  {filteredItem?.title}
                </p>
              ))}
          </div>
          <DialogFooter className="sm:justify-start">
            <DialogClose asChild>
              <Button type="button" variant="secondary" className="rounded-[0.3rem] hover:bg-black hover:text-white">
                Close
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

       </div>
     );
}

export default StudentViewCourseDetailsPage;