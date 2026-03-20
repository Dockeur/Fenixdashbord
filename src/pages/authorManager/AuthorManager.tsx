import AuthorsTable from "../../components/authors-table/AuthorsTable"
import Main from "../main/Main"


function AuthorManager() {
  return (
    <Main>
      <div>
        <AuthorsTable />
      </div>
    </Main>
  )
}

export default AuthorManager