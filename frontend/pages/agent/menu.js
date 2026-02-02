$(document).ready(function(){

    $(".painel_menu").html(`
        
          
       
           <div class="div_menu">
             
                        <!-- Header -->
                        <div class="d-flex justify-content-between align-items-center p-3 header">
                            <h4 class="m-0 fw-bold">PontoExpress</h4>
                            <i class="bi bi-gear fs-4" data-bs-toggle="offcanvas"
                             data-bs-target="#offcanvasNavbarDark"></i>
                        </div>

                  <div class="container py-5 d-flex flex-column justify-content-center align-items-center">
                 
                        <!-- Painel resumo -->
                        <div class="container mb-3">
                        <div class="summary p-3">
                            <small class="text-white-50">Resumo diário</small>
                            <div class="row text-center mt-2">
                            <div class="col-6 border-end">
                                <small class="text-white-50">Depositado</small>
                                <div class="fw-bold fs-5 text-success">Kz 120.000</div>
                            </div>
                            <div class="col-6">
                                <small class="text-white-50">Levantado</small>
                                <div class="fw-bold fs-5 text-warning">Kz 85.000</div>
                            </div>
                            </div>
                        </div>
                        </div>

                        <!-- Main -->
                        <div class="container text-center">
                        <div class="row g-3">

                            <div class="col-6">
                                <div class="card-btn card-btn1 d-flex flex-column justify-content-center align-items-center" data-menu="levantamento">
                                    <div class="icon-circle"><i class="bi bi-arrow-up"></i></div>
                                    <strong>Levantar</strong>
                                </div>
                            </div>

                            <div class="col-6">
                                <div class="card-btn card-btn1 d-flex flex-column justify-content-center align-items-center" data-menu="deposito">
                                    <div class="icon-circle"><i class="bi bi-arrow-down"></i></div>
                                    <strong>Depositar</strong>
                                </div>
                            </div>

                            <div class="col-6">
                                <div class="card-btn card-btn1 d-flex flex-column justify-content-center align-items-center" data-menu="transacao">
                                    <div class="icon-circle icon-gray"><i class="bi bi-receipt"></i></div>
                                    <strong>Transações</strong>
                                </div>
                            </div>

                            <div class="col-6">
                                <div class="card-btn card-btn1 d-flex flex-column justify-content-center align-items-center" data-menu="cadastro">
                                    <div class="icon-circle icon-gray"><i class="bi bi-person-plus"></i></div>
                                    <strong>Abrir Conta</strong>
                                </div>
                            </div>

                            <div class="col-12 mt-3">
                                <div class="danger-box card-btn1 d-flex flex-column justify-content-center align-items-center" data-menu="fecho">
                                    <div class="icon-circle" style="background:#f9caca;color:#e53935;">
                                    <i class="bi bi-box-arrow-right"></i>
                                    </div>
                                    <strong>Fechar Conta</strong>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>

                        
           </div>

            <!-- Bottom Nav -->
            <nav class="div_menu mt-auto border-top d-flex justify-content-around py-2 bottom-nav fixed-bottom">
                 <div class="text-center active">
                     <i class="bi bi-house"></i><br><small>Início</small>
                 </div>
                 <div class="text-center text-muted">
                     <i class="bi bi-arrow-left-right"></i><br><small>Transferir</small>
                 </div>
                 <div class="text-center text-muted">
                     <i class="bi bi-wallet2"></i><br><small>Contas</small>
                 </div>
                 <div class="text-center text-muted card-btn1" data-menu="perfil">
                     <i class="bi bi-person"></i><br><small>Perfil</small>
                 </div>
            </nav>

           
           <div class="div_submenu d-none">
                 <div class=" text-center mb-5 fixed-top py-2 mx-3 ">
                     <button class="btn position-absolute start-0 p-0 bt_back_menu">
                              <i class="bi bi-arrow-left fs-3 text-dark"></i>
                     </button>
                     <h4 class="fw-bold  mb-0 text_painel"></h4>
                  </div>
                 
                <div class="div_deposito d-none div" style="margin-top: 100px;"></div>
                <div class="div_levantamento d-none div" style="margin-top: 100px;"></div>
                <div class="div_transacao d-none div"></div>
                <div class="div_cadastro d-none div"></div>
                <div class="div_fecho d-none div" data-menu="fecho" style=""></div>
                <div class="div_perfil d-none div" data-menu="perfil"></div>

           </div> 







              <div class="div_definicao"></div>
           

        `)

        var valor_menu

        $(".div_menu .card-btn1").click(function(){

             valor_menu = $(this).data('menu');

            switch(valor_menu){
                case "deposito":
                     $(".div_menu").addClass("d-none");
                     $(".div_submenu").removeClass("d-none");
                     $(".div_submenu .div").addClass("d-none");
                     $(".div_deposito").removeClass("d-none");
                     $(".text_painel").text("Depósito")
                break;
                case "levantamento":
                     $(".div_menu").addClass("d-none");
                     $(".div_submenu").removeClass("d-none");
                     $(".div_submenu .div").addClass("d-none");
                     $(".div_levantamento").removeClass("d-none");
                     $(".text_painel").text("Levantamento")
                break;
                case "transacao":
                     $(".div_menu").addClass("d-none");
                     $(".div_submenu").removeClass("d-none");
                     $(".div_submenu .div").addClass("d-none");
                     $(".div_transacao").removeClass("d-none");
                     $(".text_painel").text("Transacções")
                break;
                case "cadastro":
                     $(".div_menu").addClass("d-none");
                     $(".div_submenu").removeClass("d-none");
                     $(".div_submenu .div").addClass("d-none");
                     $(".div_cadastro").removeClass("d-none");
                     $(".text_painel").text("Cadastro")
                break;
                case "fecho":
                     $(".div_menu").addClass("d-none");
                     $(".div_submenu").removeClass("d-none");
                     $(".div_submenu .div").addClass("d-none");
                     $(".div_fecho").removeClass("d-none");
                     $(".text_painel").text("Fecho de conta")
                break;
                case "perfil":
                     $(".div_menu").addClass("d-none");
                     $(".div_submenu").removeClass("d-none");
                     $(".div_submenu .div").addClass("d-none");
                     $(".div_perfil").removeClass("d-none");
                     $(".text_painel").text("Perfil")
                break;
            }
           
            
        })

        

         $(".bt_back_menu").click(function(){

             $(".div_submenu").addClass("d-none");
             $(".div_menu").removeClass("d-none");
             $(`.${valor_menu}`).addClass("d-none");

        })
})