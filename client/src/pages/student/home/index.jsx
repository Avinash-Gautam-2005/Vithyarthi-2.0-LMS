import { courseCategories } from '@/config';
import banner from '../../../../public/banner-img.png';
import { Button } from '@/components/ui/button';
import { StudentContext } from '@/context/student-context';
import {useContext, useEffect } from 'react';
import { fetchStudentViewCourseListService } from '@/services';
import { AuthContext } from '@/context/auth-context';
import { useNavigate } from 'react-router-dom';




function StudentHomePage() {
   
    const {studentViewCoursesList, setStudentViewCoursesList} = useContext(StudentContext);
    const {auth} = useContext(AuthContext);
    const navigate = useNavigate();



    function handleNavigateToCoursesPage(getCurrentId){
      sessionStorage.removeItem('filters');
      const currentFilter = {
        category : [getCurrentId]
      }
      sessionStorage.setItem('filters' , JSON.stringify(currentFilter));
      navigate('/courses');



    }




    async function fetchAllStudentViewCourses(){
        const response = await fetchStudentViewCourseListService();
        // const navigate = useNavigate();

        if(response?.success){
            setStudentViewCoursesList(response?.data);

        }
    }

    function handleCourseNavigate(courseId) {
        navigate(`/course/details/${courseId}`);
      }



    useEffect(()=>{
        fetchAllStudentViewCourses();
    },[])
    
    
    return (
        <div className="min-h-screen bg-white">
            <section className="flex flex-col lg:flex-row items-center justify-between  py-8 px-4 lg:px-8">
                <div className="lg: w-1/2 lg:pr-12">
                <h1 className="text-4xl font-bold mb-4">Learning that gets You!</h1>
                <p className="text-xl">Skills for your present and your future . Get Started with Us!</p>
                </div>
                <div className="lg:w-full mb-8 lg:mb-0">
                    <img 
                    src={banner}
                    width={600}
                    height={400}
                    className='w-full h-auto rounded-lg shadow-lg'
                    
                    />
                </div>
            </section>
            <section className="bg-gray-100 py-8 px-4 lg:px-8">
                <h2 className="text-2xl font-bold mb-4">Course Categories
                </h2>
                <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4'>
                    {
                        courseCategories.map(categoryItem=>
                            <Button 
                            className="justify-start rounded-[0.3rem] bg-gray-100" 
                            variant="outline" 
                            key={categoryItem.id}
                            onClick={()=>handleNavigateToCoursesPage(categoryItem.id)}
                            >
                                {categoryItem.label}
                            </Button>
                        )
                    }
                </div>
            </section>




        <section className="py-12 px-4 lg:px-8">
        <h2 className="text-2xl font-bold mb-6">Featured Courses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
          {studentViewCoursesList && studentViewCoursesList.length > 0 ? (
            studentViewCoursesList.map((courseItem) => (
            <div
                onClick={() => handleCourseNavigate(courseItem?._id)}
                className="border overflow-hidden shadow cursor-pointer border-gray-100 rounded-[0.5rem] transition-ease-in-out duration-200 hover:shadow-2xl hover:-translate-y-2 hover:ring-2 hover:ring-gray-200 hover:bg-gray-300"
              >
                <img
                  src={courseItem?.image}
                  width={300}
                  height={150}
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-bold mb-2">{courseItem?.title}</h3>
                  <p className="text-sm text-gray-700 mb-2">
                    {courseItem?.instructorName}
                  </p>
                  <p className="font-bold text-[16px]">
                    ${courseItem?.pricing}
                  </p>
                </div>
            </div>
            ))
          ) : (
            <h1>No Courses Found</h1>
          )}
        </div>
    </section>







        </div>

    );
     
}

export default StudentHomePage;