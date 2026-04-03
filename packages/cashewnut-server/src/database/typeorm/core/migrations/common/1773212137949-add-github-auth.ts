import { MigrationInterface, QueryRunner } from "typeorm";

export class AddGithubAuth1773212137949 implements MigrationInterface {
    name = 'AddGithubAuth1773212137949'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "core"."workspace" ADD "isGithubAuthEnabled" boolean NOT NULL DEFAULT true`);
        await queryRunner.query(`ALTER TABLE "core"."workspace" ADD "isGithubAuthBypassEnabled" boolean NOT NULL DEFAULT false`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "core"."workspace" DROP COLUMN "isGithubAuthBypassEnabled"`);
        await queryRunner.query(`ALTER TABLE "core"."workspace" DROP COLUMN "isGithubAuthEnabled"`);
    }

}
