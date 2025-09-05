import { Column, Entity, Index, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { UserExchangeKey } from "./UserExchangeKey";

@Entity("users")
export class Users {
  @PrimaryGeneratedColumn({ type: "integer", name: "user_id" })
  userId: number;

  @Column("character varying", { name: "email", unique: true })
  email: string;

  @Column("character varying", { name: "password", nullable: true })
  password: string | null;

  @Column("timestamp without time zone", {
    name: "created_at",
    default: () => "now()",
  })
  createdAt: Date;

  @Column("character varying", { name: "external_userid" })
  externalUserid: string;
}
