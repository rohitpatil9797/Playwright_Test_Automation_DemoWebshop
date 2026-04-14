import { faker } from '@faker-js/faker';
//import { parse } from ('csv-parse/sync');

export default function getUSerData(){
    return{                                                             //sends a value back from a function to wherever it was called
            gender : faker.helpers.arrayElement(['Male','Female']),
            firstName : faker.person.firstName(),
            lastName : faker.person.lastName(),
            email : faker.internet.email(),
            password : "123456789",
            country : "India",
            city : faker.location.city(),
            state : faker.location.state(),
            address : faker.location.streetAddress(),
            phone : "9898989898",
            zip : faker.location.zipCode(),

    };


}