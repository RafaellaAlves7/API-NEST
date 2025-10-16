import { BeforeInsert, Column, Entity, PrimaryColumn } from "typeorm";
const {nanoid} = require("nanoid")

@Entity('developers')
export class Developer {
        @PrimaryColumn()
        id: string;  // dev_4vvgrt84
        
        @Column()
        name: string;
    
        @Column()
        email: string;
    
        @Column()
        dateOfBirth: string;

        @BeforeInsert()
        generateId() {
            this.id = `dev_${nanoid()}`
        }
}
