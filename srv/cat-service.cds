// 1 . Namespace
// 2. Service


using {capmfullstack} from '../db/schema.cds' ;

service SchoolService{
    entity Studenttables as projection on capmfullstack.Students;
    entity TeacherTable as projection on capmfullstack.Teachers;
    entity StudentsFeeTable as projection on capmfullstack.StudentsFee;
}