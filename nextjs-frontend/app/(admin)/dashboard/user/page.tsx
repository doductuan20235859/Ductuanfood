import UserTable from "@/app/components/admin/user.table";

const ManageUserPage = () => {
  return (
    <div>
      <UserTable
        users={undefined}
        meta={{
          current: 0,
          pageSize: 0,
          pages: 0,
          total: 0,
        }}
      />
    </div>
  );
};

export default ManageUserPage;
