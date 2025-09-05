import { Column, Entity, Index, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { UserExchangeKey } from "./UserExchangeKey";

@Entity("exchange")
export class Exchange {
  @PrimaryGeneratedColumn({ type: "integer", name: "exchange_id" })
  exchangeId: number;

  @Column("character varying", { name: "exchange_name", nullable: true })
  exchangeName: string | null;

  @Column("boolean", {
    name: "allow_fast_connect",
    nullable: true,
    default: () => "false",
  })
  allowFastConnect: boolean | null;

  @Column("character varying", {
    name: "allow_api_connect",
    nullable: true,
    default: () => "true",
  })
  allowApiConnect: string | null;

  // Quan hệ 1-N với UserExchangeKey
  @OneToMany(() => UserExchangeKey, (uek) => uek.exchange)
  userExchangeKeys: UserExchangeKey[];
}
