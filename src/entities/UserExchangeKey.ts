import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Exchange } from "./Exchange";

@Entity("user_exchange_key")
export class UserExchangeKey {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @Column("integer", { name: "user_id" })
  userId: number;

  @Column("integer", { name: "exchange_id" })
  exchangeId: number;

  @Column("character varying", { name: "key_name" })
  keyName: string;

  @Column("character varying", { name: "api_key" })
  apiKey: string;

  @Column("character varying", { name: "api_secret" })
  apiSecret: string;

  @Column("character varying", { name: "encrypted_user_secret" })
  encryptedUserSecret: string;

  @Column("boolean", { name: "is_spot" })
  isSpot: boolean;

  @Column("boolean", { name: "is_future" })
  isFuture: boolean;

  @Column("character varying", { name: "allow_ips" })
  allowIps: string;

  @Column("timestamp without time zone", {
    name: "created_time",
    nullable: true,
    default: () => "now()",
  })
  createdTime: Date | null;

  @Column("boolean", {
    name: "is_enable",
    nullable: true,
    default: () => "true",
  })
  isEnable: boolean | null;

  // ✅ Quan hệ N-1 với Exchange
  @ManyToOne(() => Exchange, (exchange) => exchange.userExchangeKeys)
  @JoinColumn({ name: "exchange_id" })
  exchange: Exchange;

}
