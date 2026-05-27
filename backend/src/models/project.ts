import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../utils/database.js';

export interface ProjectAttributes {
  id: number;
  name: string;
  description: string;
  status: string;
  ownerName: string;
  dueDate: Date;
  progress: number;
}

export interface ProjectCreationAttributes extends Optional<ProjectAttributes, 'id'> {}

export default class Project extends Model<ProjectAttributes, ProjectCreationAttributes> implements ProjectAttributes {
  public id!: number;
  public name!: string;
  public description!: string;
  public status!: string;
  public ownerName!: string;
  public dueDate!: Date;
  public progress!: number;
}

Project.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    ownerName: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    dueDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    progress: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0,
        max: 100
      }
    }
  },
  {
    tableName: 'projects',
    sequelize
  }
);
