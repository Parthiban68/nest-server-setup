import { Column, Model, Table, DataType } from "sequelize-typescript";

@Table({
  tableName: "your_tablename",
  timestamps: false,
})
export class Employee extends Model<Employee> {
  @Column({
    type: DataType.CHAR,
    primaryKey: true,
    autoIncrement: true,
  })
  emp_id: string;

  @Column({ type: DataType.CHAR })
  first_name: string;

  @Column({ type: DataType.CHAR })
  last_name: string;
}
