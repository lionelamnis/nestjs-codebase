import { Test, TestingModule } from '@nestjs/testing';
import { DatabaseService } from './database.service';
import { ConfigModule } from '@nestjs/config';

describe('DatabaseService', () => {
    let service: DatabaseService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            imports: [
                ConfigModule.forRoot({
                    isGlobal: true, // nếu chưa khai báo ở AppModule
                    envFilePath: '.env', // có thể bỏ qua nếu mặc định là `.env`
                }),
            ],
            providers: [DatabaseService],
        }).compile();
        service = module.get<DatabaseService>(DatabaseService);
      
        await service.onModuleInit(); // Initialize the service
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    // it('should connect to the database', async () => {
    //     const isConnected = await service.testConnection();
    //     expect(isConnected).toBe(true);
    // });
});