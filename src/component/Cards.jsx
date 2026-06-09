import React, { useState } from "react";
import Card from "./Card";


// const Cards=({courses})=>{

// let allCourse=[];
// const getCourse=()=>{
//     object.values(course).forEach((courseCetegory)=>{
//         courseCetegory.forEach((courses)=>{
//             allCourse.push(courses);
//         })
//     })
//     return allCourse;
// }

const Cards = ({ courses, category }) => {

  const [likeCourse, setLikeCourse]= useState([]);


  let allCourse = [];
  const getCourse = () => {

if(category==="All"){
    Object.values(courses).forEach((courseCategory) => {
      courseCategory.forEach((course) => {
        allCourse.push(course);
      });
    });
   return allCourse;
  } else{
    return courses[category];
  }


  };

    return(
        <div className="flex flex-wrap justify-center gap-4 mb-4">
            {
getCourse().map((course)=>{
  return  <Card key={course.id} course={course} likeCourse={likeCourse} setLikeCourse={setLikeCourse}/>

})

}
        </div>
    )
}

export default Cards;