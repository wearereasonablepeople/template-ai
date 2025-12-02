import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { PipelineModule } from '@api/pipeline/pipeline.module';

/**
 * App module.
 */
@Module({
    imports: [
        PipelineModule,

        /**
         * Registered routes.
         *
         * These routes represent the registered endpoints in the application.
         */
        RouterModule.register([
            {
                path: 'api',
                children: [
                    {
                        path: 'pipeline',
                        children: [{ path: 'request', module: PipelineModule }],
                    },
                ],
            },
        ]),
    ],
})
export class AppModule {}
