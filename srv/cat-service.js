// 1. Libraries
// 2. service immplementations




const cds = require('@sap/cds');
const { SELECT } = require('@sap/cds/lib/ql/cds-ql');

module.exports = cds.service.impl(
    async function (srv) {

        this.before('CREATE', 'Studenttables', async req => {
            console.log('Enter the validtion');
        })

        this.before('CREATE', 'StudentsFeeTable', async req => {
            console.log('Enter the validtion');
        })

        // this.after('GET', 'Studenttables', async (req, res) => {
        //     res.results.forEach(async function (item) {
        //         item.student_name = item.student_name.toUpperCase();
        //         let data = await SELECT.from('SchoolService_Studenttables').where({ student_id: item.student_id });
        //         let a = data;
        //         return item;
        //     });

        this.on('GET', 'Studenttables', async (req, res) => {

            let data = await SELECT.from('SchoolService_TeacherTable');
            let retData = [];
            data.forEach(function (item) {
                retData.push({
                    student_id: item.teacher_id,
                    student_name: item.teacher_name,
                    student_class: item.teacher_experience.toString()
                });
            })
            return retData;




            
            // let data = await SELECT.from('SchoolService_Studenttables');
            // return data;
        })
    })


