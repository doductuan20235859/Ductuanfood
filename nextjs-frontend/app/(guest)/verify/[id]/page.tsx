import Verify from "@/app/components/auth/verify";

// 1. Nhận params.id là 'string'
const VerifyPage = ({ params }: { params: { id: string } }) => {
  // 2. Chuyển đổi 'id' từ string sang number
  // Dấu '+' là cách nhanh nhất để làm việc này
  const numericId = +params.id;

  return (
    <>
      {/* 3. Truyền 'numericId' (đã là number) vào component con */}
      <Verify id={numericId} />
    </>
  );
};

export default VerifyPage;
