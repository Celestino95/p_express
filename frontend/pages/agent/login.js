$(document).ready(function () {



    $(".painel_login").html(`
        

            <div class="div_login container py-5 d-flex flex-column justify-content-center align-items-center ">
               
                    

                    <div class="d-flex flex-column  justify-content-between ">

                              <!-- Conteúdo -->
                              <div class="p-4">

                                    <!-- Header -->
                                    <div class="position-relative text-center mb-5">
                                          <h1 class="fw-bold fs-5 mb-0">PontoExpress</h1>
                                    </div>

                                    <!-- Texto -->
                                    <div class="text-center">
                                          <h2 class="fw-bold display-6 mb-2">Bem-vindo de volta</h2>
                                          <p class="text-secondary">
                                          Escolha como você gostaria de entrar.
                                          </p>
                                    </div>

                                    <!-- Opções -->
                                    <div class="mt-5 d-grid gap-3">

                                          <!-- Impressão digital -->
                                          <button class="btn border rounded-4 shadow-sm text-start p-3 d-flex align-items-center gap-3">
                                          <div class="icon-box d-flex align-items-center justify-content-center">
                                          <i class="bi bi-fingerprint fs-3"
                                                style="color: var(--brand-color)"></i>
                                          </div>
                                          <span class="fw-medium flex-grow-1">
                                          Entrar com impressão digital
                                          </span>
                                          </button>

                                          <!-- PIN -->
                                          <button class="btn border rounded-4 shadow-sm text-start p-3 d-flex align-items-center gap-3 bt_pin">
                                          <div class="icon-box d-flex align-items-center justify-content-center">
                                          <i class="bi bi-shield-lock fs-3"
                                                style="color: var(--brand-color)"></i>
                                          </div>
                                          <span class="fw-medium flex-grow-1">
                                          Entrar com PIN
                                          </span>
                                          </button>

                                    </div>
                             </div>

                      </div>


                    

               
            </div>



        <!-- CODIGO PIN -->

            <div class="div_pin container text-center justify-content-center align-items-center d-none"  style="max-width:360px">
               
            
                    <!-- Header -->
                  <div class=" text-center mb-5 fixed-top py-3 mx-3">
                     <button class="btn position-absolute start-0 p-0 bt_back_pin">
                              <i class="bi bi-arrow-left fs-3 text-dark"></i>
                     </button>
                     <h1 class="fw-bold fs-5 mb-0"></h1>
                  </div>

                  
                  <div class="" style="margin-top:110px">

                       <h4 class="fw-bold mb-1" style="color:#f04b23">PontoExpress</h4>
                        <small class="text-muted">Digite o seu PIN</small>

                        <!-- PIN dots -->
                        <div class="d-flex justify-content-center gap-3 my-4">
                        <div class="pin-dot"></div>
                        <div class="pin-dot"></div>
                        <div class="pin-dot"></div>
                        <div class="pin-dot"></div>
                        </div>

                        <div class="row g-2">
                              <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="1">1</button></div>
                              <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="2">2</button></div>
                              <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="3">3</button></div>

                              <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="4">4</button></div>
                              <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="5">5</button></div>
                              <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="6">6</button></div>
                              <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="7">7</button></div>
                              <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="8">8</button></div>
                              <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="9">9</button></div>

                              <div class="col-4">
                              <button class="btn btn-outline-secondary w-100 key-btn" data-action="clear">⌫</button>
                              </div>
                              <div class="col-4">
                              <button class="btn btn-outline-dark w-100 key-btn" data-key="0">0</button>
                              </div>
                              
                        </div>
                 </div>
            
            </div>
        
        
        `)


        $(".bt_pin").click(function(){

              $(".div_login").addClass("d-none");
              $(".div_pin").removeClass("d-none");
        })

         $(".bt_back_pin").click(function(){

              $(".div_login").removeClass("d-none");
              $(".div_pin").addClass("d-none");
        })

     
      $(function () {

      const PIN_CORRETO = "1234";
      let pin = "";

      $(".key-btn").on("click", function () {
            const key = $(this).data("key");
            const action = $(this).data("action");

            // Número digitado
            if (key !== undefined && pin.length < 4) {
            pin += key;
            atualizarDots();

            // 👉 Quando chegar a 4 dígitos, valida automaticamente
            if (pin.length === 4) {
            validarPin();
            }
            }

            // Limpar PIN
            if (action === "clear") {
            limparPin();
            }
      });

      function validarPin() {
            setTimeout(() => {
            if (pin === PIN_CORRETO) {
            // ✅ AÇÃO DE SUCESSO
            
            // window.location.href = "home.html";
                  $(".div_pin").addClass("d-none");
                  $(".painel_login").addClass("d-none");
                  $(".painel_menu").removeClass("d-none");
                  limparPin();
            } else {
            // ❌ PIN errado
            
                  limparPin();
            }
            }, 200); // pequeno delay para UX
      }

      function atualizarDots() {
            $(".pin-dot").removeClass("active");
            $(".pin-dot").each(function (i) {
            if (i < pin.length) {
            $(this).addClass("active");
            }
            });
      }

      function limparPin() {
            pin = "";
            $(".pin-dot").removeClass("active");
      }

      });

})