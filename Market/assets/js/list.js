
$(document).ready(function () {
    var link = window.location.href;
   
    link = link.replace("http://emrooz.xyz/Home/Products/", "");
    link = link.split('=');
    var event = link[1].split('&')[0];
    $.post("/Home/catslist")

        .done(function (res) {

            $("#prodlist").empty();
            var ul = document.createElement('ul');
            ul.setAttribute("id", "testul");
            document.getElementById("prodlist").appendChild(ul);
            for (var item in res) {
                $("#testul").append(

                    '<li id="categsli_' + res[item].pkID + '"><span id="spanli_' + res[item].pkID + '" class="allcat catsli_' + res[item].pkID + '" onclick=expand(this.id)>' + res[item].Categories + '</span></li>'


                )

            }

        })

        .fail(function () {

        })

        .always(function () {

        });
})


function expand(cn) {

    var idd = cn.split('_');
    var t = document.getElementById("testul_" + idd[1]);
    if (t == null) {

        var ul2 = document.createElement('ul');
        ul2.setAttribute("class", "nested");
        ul2.setAttribute("id", "testul_" + idd[1]);
        document.getElementById("categsli_" + idd[1]).appendChild(ul2);
    }
    $.post("/Home/subcatlist", { id: idd[1] })

        .done(function (res) {
            $("#testul_" + idd[1]).empty();

            if (document.title.split('/').length == 4) {
                for (var item in res) {
                    var spaces = res[item].subCategories.replace(/ /g, "-");
                   
                    $("#testul_" + idd[1]).append(
                        '<li class="addedsubcat"><a class="addedsubspan" href="http://emrooz.xyz/Home/Products/?prod1=' + spaces + '&prod2=' + res[item].UCode + '&prod3=' + res[item].hashed + '" id="products_' + res[item].subCategories + '_' + res[item].hashed + '_' + res[item].UCode + '">' + res[item].subCategories + '</a></li>'
                    )
                }
            }
            else if (document.title.split('/').length == 2) {
                
                for (var item in res) {
                    var spaces = res[item].subCategories.replace(/ /g, "-");
                    $("#testul_" + idd[1]).append(
                        '<li class="addedsubcat"><a class="addedsubspan"  href="http://emrooz.xyz/Home/Products/?event=' + event + '&prod2=' + spaces + '&prod3=' + res[item].hashed + '" id="event_' + res[item].subCategories + '_' + res[item].hashed + '_' + res[item].UCode + '">' + res[item].subCategories + '</a></li>'
                    )
                }
            }
            else {
                for (var item in res) {
                    var spaces = res[item].subCategories.replace(/ /g, "-");
                    $("#testul_" + idd[1]).append(
                        '<li class="addedsubcat"><a class="addedsubspan" href="http://emrooz.xyz/Home/Products/?param1=' + spaces + '&param2=' + res[item].UCode + '&param3=' + res[item].hashed + '" id="product_' + res[item].subCategories + '_' + res[item].hashed + '_' + res[item].UCode + '">' + res[item].subCategories + '</a></li>'
                    )
                }
            }
            var thiss = document.getElementById("categsli_" + idd[1]);
            var rotate = document.getElementById("spanli_" + idd[1]);

            thiss.parentElement.querySelector("#testul_" + idd[1]).classList.toggle("active");
            rotate.classList.toggle("caret-down");
        })

        .fail(function () {

        })

        .always(function () {

        });

}

