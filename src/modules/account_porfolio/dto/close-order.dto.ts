import { Type } from "class-transformer";
import { IsIn, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { ORDER_TYPE, POSITION_SIDE } from "../../../common/constants/order.constants";

export class CloseBaseDto {
    @IsNotEmpty({ message: 'keyId is required' })
    @IsNumber({}, { message: 'keyId must be a number' })
    @Type(() => Number)
    keyId: number;

}

export class ClosePositionDto extends CloseBaseDto {

    @IsString({ message: "Symbol must be a string" })
    @IsNotEmpty({ message: "Symbol should not be empty" })
    symbol: string;

    @IsOptional()
    @IsNumber()
    price: number;

    @IsOptional()
    @IsString()
    @IsIn([POSITION_SIDE.BOTH, POSITION_SIDE.LONG, POSITION_SIDE.SHORT], {
        message: 'marginType must be either "BOTH" or "LONG" or "SHORT"',
    })
    positionSide: string;

    @IsString({ message: 'type is required' })
    @IsIn([ORDER_TYPE.LIMIT, ORDER_TYPE.MARKET], {
        message: 'type must be either "LIMIT" or "MARKET"',
    })
    type: string;
}



export class CloseOrderDto extends CloseBaseDto {

    @IsString({ message: "Symbol must be a string" })
    @IsNotEmpty({ message: "Symbol should not be empty" })
    symbol: string;

    @IsNotEmpty({ message: "orderId should not be empty" })
    @IsNumber({}, { message: "orderId must be a number" })
    orderId: number;
}



export class CloseAPositionDto extends CloseBaseDto {

    @IsString({ message: "Symbol must be a string" })
    @IsNotEmpty({ message: "Symbol should not be empty" })
    symbol: string;

    @IsString({ message: 'type is required' })
    @IsIn([ORDER_TYPE.LIMIT, ORDER_TYPE.MARKET], {
        message: 'type must be either "LIMIT" or "MARKET"',
    })
    type: string;

    @IsOptional()
    @IsNumber()
    price: number;

    @IsOptional()
    @IsString()
    @IsIn([POSITION_SIDE.BOTH, POSITION_SIDE.LONG, POSITION_SIDE.SHORT], {
        message: 'marginType must be either "BOTH" or "LONG" or "SHORT"',
    })
    positionSide: string;
}

export class ReversePosition extends CloseBaseDto {
    @IsString({ message: "Symbol must be a string" })
    @IsNotEmpty({ message: "Symbol should not be empty" })
    symbol: string;

}