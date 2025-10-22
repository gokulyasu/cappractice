// 1 namespace
// 2. Entities


namespace capmfullstack;

entity Students{
    key student_id : String(5);
    student_name : String(38);
    student_class : String(5);

}


entity Teachers{
    key teacher_id : String(5);
    teacher_name : String(40);
    teacher_experience : Integer;
}


entity StudentsFee{
    key student_id : String(5);
    feePaid : String;
}

