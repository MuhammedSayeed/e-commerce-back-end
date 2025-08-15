-- CreateTable
CREATE TABLE "public"."verification_codes" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER,
    "code" TEXT NOT NULL,
    "expireDate" TIMESTAMP(3) NOT NULL DEFAULT now() + interval '15 minutes',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "verification_codes_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."verification_codes" ADD CONSTRAINT "verification_codes_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
