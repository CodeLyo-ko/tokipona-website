$(document).ready(function(){
    // on cache les sections qui correspondent aux différentes pages
    $("section").hide()
    // on affiche uniquement la page d'accueil
    $("section#accueil").show()
    $("p#accueil").addClass("active")
    //les réponses de l'activité 2 sont cachés, elles sont là pour la correction
    $("#a2 .correct").hide()

    //les variables pour le bilan
    var totaltotal = 0;
    var truetotal = 0;
    var falsetotal = 0;
    var notdone = 3;

    // fonction pour changer de page
    $("nav p").on("click", function() {
        //on cache la page active
        $("nav p").removeClass("active")
        $("section").hide()

        //on affiche la section correspondante au lien qui a été cliqué
        let id = $(this).attr("id");
        $("section#" + id).show()
        $("p#" + id).addClass("active")

    });

    // fonction pour sélectionner les images dans l'activité 1
    $("#a1 li").on("click", function() {
        //si l'activité a déjà été faite, rien ne se passe
        if (!$(this).parents("section").hasClass("done")) {

            //il n'y a qu'une seule image sélectionnée à la fois
            $(this).parent().children().not(this).removeClass("selected");
            //si l'image était déjà sélectionnée, elle est déselectionnée
            $(this).toggleClass("selected");
        }
    });

    // fonction pour afficher les résultats de l'activité 1
    $("#a1 button").on("click", function() {
        
        //on enlève le potentiel message d'erreur
        $(this).parent().find(".warning").remove();


        //nombre de questions
        var total = $(this).parent("section").find("ul").length;
        //nombre de réponses sélectionnées
        var selected = $(this).parent("section").find(".selected").length;
        //nombre de réponses correctes sélectionnées
        var correct = $(this).parent("section").find(".selected.correct").length;

        // s'il n'y a pas une réponse sélectionnée pour chaque question, on affiche un message d'erreur
        if (selected < total) {
            $(this).after("<p class=\"warning\">Veuillez répondre à chaque question</p>");
        }
        else {
            // on affiche le résultat
            $(this).after("<p>" + correct + " réponse(s) juste(s) sur " + total + "</p>");

            // on affiche la correction
            $(this).parent("section").find(".correct").addClass("true");
            $(this).parent("section").find(".selected").not(".correct").addClass("false");
            $(this).parent("section").find("li").removeClass("selected");
            $(this).parent().addClass("done");
            // on désactive le bouton
            $(this).prop("disabled",true);

            //on affiche les résultats dans le bilan
            $("#true1").html(correct);
            $("#false1").html(total - correct);
            $("#total1").html(total);
            totaltotal += total;
            truetotal += correct;
            falsetotal += (total - correct);
            notdone -= 1;

            //si toutes les activitées ont été faites, on affiche le total
            if (notdone == 0) {
                $("#truetotal").html(truetotal);
                $("#falsetotal").html(falsetotal);
                $("#totaltotal").html(totaltotal);
            }

        }
    });

    // fonction pour afficher les résultats dans l'activité 3
    $("#a3 button").on("click", function() {
        //on enlève le potentiel message d'erreur
        $(this).parent().find(".warning").remove();

        //liste des réponses
        var inputs = $(this).parent().find("input");

        var ok = 1;
        var correct = 0;

        //on regarde s'il y a 1 réponse à chaque question
        inputs.each(function() {
            if ($(this).val().length == 0) {
                ok = 0;
            }
        });

        //sinon, on affiche un message d'erreur
        if (!ok) {
            $(this).after("<p class=\"warning\">Veuillez répondre à chaque question</p>");
        }

        else { 
            //on affiche la correction à chaque question
            inputs.each(function() {
                //on désactive le champ de texte
                $(this).prop("disabled", true);
                
                //on affiche la réponse
                if ($(this).val() == $(this).attr("name")) {
                    $(this).after(" <span class=\"true\">" + $(this).attr("name") + "</span>");
                    correct += 1;
                }
                else {
                    $(this).after(" <span class=\"false\">" + $(this).attr("name") + "</span>");
                }
            });

            //on affiche le résultat
            $(this).after("<p>" + correct + " réponse(s) juste(s) sur " + inputs.length + "</p>");
            $(this).parent().addClass("done");

            //on désactive le bouton
            $(this).prop("disabled",true);
            
            //on affiche les résultats dans le bilan
            $("#true3").html(correct);
            $("#false3").html(inputs.length - correct);
            $("#total3").html(inputs.length);
            totaltotal += inputs.length;
            truetotal += correct;
            falsetotal += (inputs.length - correct);
            notdone -= 1;

            //si toutes les activités ont été faites, on affiche le total
            if (notdone == 0) {
                $("#truetotal").html(truetotal);
                $("#falsetotal").html(falsetotal);
                $("#totaltotal").html(totaltotal);
            }
        }



    });

    //fonction pour cliquer sur les mots dans l'activité 2
    $("#a2 span").on("click", function(){
        // s'il a déjà été utilisé, rien ne se passe
        if (!$(this).hasClass("used")) {
            //on ajoute le mot à la réponse
            $(this).parents("div").find(".answer").append("<span>" + $(this).html() + "</span>");
            $(this).addClass("used");
        }
    });

    //fonction pour réinitialiser les réponses en cas d'erreur dans l'activité 2
    $("#a2 button.reset").on("click", function(){

        //on réinitialise les mots utilisés
        $(this).parent().find(".used").removeClass("used");

        //on enlève la réponse
        $(this).parent().find(".answer").html("");
    });

    //fonction pour afficher les résultats de l'activité 2
    $("#a2 button.result").on("click", function() {
        //on enlève le potentiel message d'erreur
        $(this).parent().find(".warning").remove();

        //liste des questions
        var inputs = $(this).parent().find("div");

        var ok = 1;
        var correct  = 0;
        //on regarde s'il y a bien une réponse complète à chaque question
        inputs.each(function() {
            if ($(this).find(".answer span").length != $(this).find(".words span").length) {
                ok = 0;
            }
        });

        //sinon, on affiche un message d'erreur
        if (!ok) {
            $(this).after("<p class=\"warning\">Veuillez répondre à chaque question</p>");
        }
        else {
            //on affiche la correction pour chaque question
            inputs.each(function() {
                if ($(this).find(".answer").html() == $(this).find(".correct").html()) {
                    $(this).find(".correct").addClass("true");
                    correct += 1;
                }
                else {
                    $(this).find(".correct").addClass("false");
                }

                $(this).find(".correct").show();
                //on désactive les boutons de réinitialisation
                $(this).find("button").prop("disabled", true);

            });

            //on affiche les résultats
            $(this).after("<p>" + correct + " réponse(s) juste(s) sur " + inputs.length + "</p>");
            //on désactive le bouton
            $(this).prop("disabled", true);

            //on affiche les résultats dans le bilan
            $("#true2").html(correct);
            $("#false2").html(inputs.length - correct);
            $("#total2").html(inputs.length);
            totaltotal += inputs.length;
            truetotal += correct;
            falsetotal += (inputs.length - correct);
            notdone -= 1;

            //si toutes les activités ont été faites, on affiche le total
            if (notdone == 0) {
                $("#truetotal").html(truetotal);
                $("#falsetotal").html(falsetotal);
                $("#totaltotal").html(totaltotal);
            }

        }
    });
});

