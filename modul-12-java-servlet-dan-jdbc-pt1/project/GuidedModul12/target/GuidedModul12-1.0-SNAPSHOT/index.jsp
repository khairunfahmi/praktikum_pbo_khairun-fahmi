<%@page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <title>Praktikum Servlet</title>
    </head>
    <body>
        <form method="get" action="PrakServlet">
            NIM: <input type="text" name="nim" /> <br />
            Nama: <input type="text" name="nama" /> <br />
            <input type="submit" value="Kirim" />
        </form>
        <br />
        <%
            if (request.getAttribute("nim") != null && request.getAttribute("nama") != null) {
                out.print(request.getAttribute("nim") + "<br />");
                out.print(request.getAttribute("nama") + "<br />");
            }
        %>
    </body>
</html>