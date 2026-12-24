import {
    useGetUsersQuery,
    useUpdateUserRoleMutation,
  } from "../store/apiSlice";
  
  export default function AdminUsersPage() {
    const {
        data: users = [],
        isLoading,
        isError,
        error,
      } = useGetUsersQuery();
      
      console.log("İstifadəçilər:", users);
      console.log("Xəta:", isError, error);
  
    const [updateUserRole, { isLoading: isUpdating }] =
      useUpdateUserRoleMutation();
  
    async function handleRoleChange(
      id: string,
      role: "user" | "admin"
    ) {
      try {
        await updateUserRole({ id, role }).unwrap();
        alert("İstifadəçi rolu uğurla dəyişdirildi!");
      } catch {
        alert("Rol dəyişdirilərkən xəta baş verdi.");
      }
    }
  
    return (
      <div className="min-h-screen bg-[#f3eadb] p-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-serif text-[#5b3928] mb-2">
            İstifadəçilərin idarə edilməsi
          </h1>
  
          <p className="text-[#80634e] mb-8">
            Whispers of History — İstifadəçi siyahısı
          </p>
  
          <section className="bg-[#fffaf0] p-6 rounded-xl shadow">
            {isLoading ? (
              <p>İstifadəçilər yüklənir...</p>
            ) : users.length === 0 ? (
              <p>İstifadəçi tapılmadı.</p>
            ) : (
              <div className="space-y-4">
                {users.map((user) => (
                  <div
                    key={user._id || user.id}
                    className="border border-[#d8c4a8] p-4 rounded-lg flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <h2 className="font-semibold text-[#5b3928]">
                        {user.name}
                      </h2>
                      <p className="text-sm text-[#80634e]">
                        {user.email}
                      </p>
                      <p className="text-sm mt-1">
                        Rol: {user.role === "admin" ? "Admin" : "İstifadəçi"}
                      </p>
                    </div>
  
                    <button
                      type="button"
                      disabled={isUpdating}
                      onClick={() =>
                        handleRoleChange(
                          user._id || user.id,
                          user.role === "admin" ? "user" : "admin"
                        )
                      }
                      className="bg-[#6b4632] text-white px-4 py-2 rounded-lg hover:bg-[#503322] disabled:opacity-50"
                    >
                      {user.role === "admin" ? "İstifadəçi et" : "Admin et"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    );
  }